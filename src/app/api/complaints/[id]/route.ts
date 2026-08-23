import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const complaint = await prisma.complaint.findUnique({
    where: { id: params.id },
    include: {
      resident: { select: { id: true, name: true, email: true, flatNumber: true, phone: true } },
      history: {
        include: { actor: { select: { id: true, name: true, role: true } } },
        orderBy: { createdAt: "asc" },
      },
      attachments: { orderBy: { createdAt: "asc" } },
    },
  });

  if (!complaint) {
    return NextResponse.json({ success: false, error: "Complaint not found" }, { status: 404 });
  }

  // Residents can only see their own complaints
  if (user.role === "RESIDENT" && complaint.residentId !== user.id) {
    return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({ success: true, data: complaint });
}


export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const complaint = await prisma.complaint.findUnique({
    where: { id: params.id },
    include: { attachments: true, history: true },
  });

  if (!complaint) {
    return NextResponse.json({ success: false, error: "Complaint not found" }, { status: 404 });
  }

  // Only the complaint owner can delete
  if (user.role === "RESIDENT" && complaint.residentId !== user.id) {
    return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  }

  // Only OPEN complaints can be deleted (can't delete in-progress or resolved)
  if (complaint.status !== "OPEN") {
    return NextResponse.json(
      { success: false, error: "Only OPEN complaints can be deleted. Admin has already started working on this." },
      { status: 400 }
    );
  }

  // Delete attachments, history, then complaint
  await prisma.complaintAttachment.deleteMany({ where: { complaintId: params.id } });
  await prisma.complaintHistory.deleteMany({ where: { complaintId: params.id } });
  await prisma.notification.deleteMany({ where: { relatedComplaintId: params.id } });
  await prisma.complaint.delete({ where: { id: params.id } });

  return NextResponse.json({ success: true, message: "Complaint deleted" });
}
