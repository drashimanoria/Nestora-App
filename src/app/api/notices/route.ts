import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { sendImportantNoticeEmail } from "@/lib/email";
import { createImportantNoticeNotification } from "@/lib/notifications";

export async function GET() {
  const notices = await prisma.notice.findMany({
    include: { author: { select: { id: true, name: true } } },
    orderBy: [{ isImportant: "desc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ success: true, data: notices });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Admin access required" }, { status: 403 });
  }

  const { title, content, isImportant } = await request.json();

  if (!title || !content) {
    return NextResponse.json(
      { success: false, error: "Title and content are required" },
      { status: 400 }
    );
  }

  const notice = await prisma.notice.create({
    data: {
      title: title.trim(),
      content: content.trim(),
      authorId: user.id,
      isImportant: isImportant || false,
    },
    include: { author: { select: { id: true, name: true } } },
  });

  // Get all verified residents
  const residents = await prisma.user.findMany({
    where: { role: "RESIDENT", emailVerified: true },
    select: { id: true, name: true, email: true },
  });

  // Create in-app notifications for ALL notices
  if (residents.length > 0) {
    await createImportantNoticeNotification(
      residents.map((r) => r.id),
      notice.title,
      notice.id
    ).catch(console.error);
  }

  // Send email notifications to ALL verified residents
  let emailsSent = 0;
  let emailsFailed = 0;

  if (residents.length > 0) {
    const results = await Promise.allSettled(
      residents.map((resident) =>
        sendImportantNoticeEmail(
          resident.email,
          resident.name,
          notice.title,
          notice.content
        )
      )
    );

    results.forEach((r) => {
      if (r.status === "fulfilled" && r.value) emailsSent++;
      else emailsFailed++;
    });

    console.log(
      `[Notice] "${notice.title}" — emails sent: ${emailsSent}, failed: ${emailsFailed}, total residents: ${residents.length}`
    );
  }

  return NextResponse.json(
    {
      success: true,
      data: notice,
      meta: { emailsSent, emailsFailed, totalResidents: residents.length },
    },
    { status: 201 }
  );
}
