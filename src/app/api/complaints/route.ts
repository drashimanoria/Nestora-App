import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { generateComplaintNumber, createCreationHistory } from "@/lib/complaints";
import { sendComplaintConfirmationEmail } from "@/lib/email";
import { VALID_CATEGORIES, VALID_PRIORITIES } from "@/types";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const status = searchParams.get("status");
  const priority = searchParams.get("priority");
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const sort = searchParams.get("sort") || "newest";

  const where: Record<string, unknown> = {};
  if (user.role === "RESIDENT") where.residentId = user.id;
  if (status) where.status = status;
  if (priority) where.priority = priority;
  if (category) where.category = category;
  if (search) {
    where.OR = [
      { complaintNumber: { contains: search } },
      { title: { contains: search } },
      { description: { contains: search } },
      { resident: { name: { contains: search } } },
      { resident: { flatNumber: { contains: search } } },
    ];
  }

  const orderBy: Record<string, string> = {};
  switch (sort) {
    case "oldest": orderBy.createdAt = "asc"; break;
    case "priority": orderBy.priority = "desc"; break;
    case "status": orderBy.status = "asc"; break;
    default: orderBy.createdAt = "desc";
  }

  const [complaints, total] = await Promise.all([
    prisma.complaint.findMany({
      where,
      include: {
        resident: { select: { id: true, name: true, email: true, flatNumber: true, phone: true } },
        _count: { select: { attachments: true } },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.complaint.count({ where }),
  ]);

  return NextResponse.json({
    success: true,
    data: { complaints, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } },
  });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { title, category, description, priority } = await request.json();

    if (!title || !category || !description) {
      return NextResponse.json({ success: false, error: "Title, category, and description are required" }, { status: 400 });
    }
    if (!VALID_CATEGORIES.includes(category)) {
      return NextResponse.json({ success: false, error: "Invalid category" }, { status: 400 });
    }
    if (title.trim().length < 5) {
      return NextResponse.json({ success: false, error: "Title must be at least 5 characters" }, { status: 400 });
    }
    if (description.trim().length < 10) {
      return NextResponse.json({ success: false, error: "Description must be at least 10 characters" }, { status: 400 });
    }

    const complaintPriority = (priority && VALID_PRIORITIES.includes(priority)) ? priority : "MEDIUM";
    const complaintNumber = await generateComplaintNumber();

    const complaint = await prisma.complaint.create({
      data: {
        complaintNumber,
        residentId: user.id,
        title: title.trim(),
        category,
        description: description.trim(),
        status: "OPEN",
        priority: complaintPriority,
      },
      include: {
        resident: { select: { id: true, name: true, email: true, flatNumber: true } },
      },
    });

    await createCreationHistory(complaint.id, user.id);

    // Send confirmation email — await with timeout so we can report success/failure
    let emailSent = false;
    try {
      const emailPromise = sendComplaintConfirmationEmail(
        complaint.resident.email,
        complaint.resident.name,
        complaint.complaintNumber,
        complaint.title,
        complaint.category,
        complaint.priority
      );
      const timeoutPromise = new Promise<boolean>((_, reject) =>
        setTimeout(() => reject(new Error("Email timeout after 15s")), 15000)
      );
      emailSent = await Promise.race([emailPromise, timeoutPromise]);
    } catch (err) {
      console.error(`[Complaint] ${complaint.complaintNumber} confirmation email error:`, err);
    }

    console.log(`[Complaint] ${complaint.complaintNumber} created by ${complaint.resident.email} | confirmation email: ${emailSent ? "sent" : "failed"}`);

    return NextResponse.json({
      success: true,
      data: complaint,
      meta: { emailSent },
    }, { status: 201 });
  } catch (error) {
    console.error("[Complaints POST]", error);
    return NextResponse.json({ success: false, error: "Failed to create complaint" }, { status: 500 });
  }
}
