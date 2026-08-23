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

  const complaint = await prisma.complaint.findUnique({ where: { id: params.id } });
  if (!complaint) {
    return NextResponse.json({ success: false, error: "Complaint not found" }, { status: 404 });
  }

  if (user.role === "RESIDENT" && complaint.residentId !== user.id) {
    return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  }

  const history = await prisma.complaintHistory.findMany({
    where: { complaintId: params.id },
    include: { actor: { select: { id: true, name: true, role: true } } },
    orderBy: { createdAt: "asc" },
  });

  return NextResponse.json({ success: true, data: history });
}
