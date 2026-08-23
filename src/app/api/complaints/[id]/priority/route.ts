import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { createPriorityHistory } from "@/lib/complaints";
import { VALID_PRIORITIES, Priority } from "@/types";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Admin access required" }, { status: 403 });
  }

  const { priority } = await request.json();

  if (!priority || !VALID_PRIORITIES.includes(priority)) {
    return NextResponse.json(
      { success: false, error: "Valid priority required (LOW, MEDIUM, HIGH)" },
      { status: 400 }
    );
  }

  const complaint = await prisma.complaint.findUnique({ where: { id: params.id } });
  if (!complaint) {
    return NextResponse.json({ success: false, error: "Complaint not found" }, { status: 404 });
  }

  const updated = await prisma.complaint.update({
    where: { id: params.id },
    data: { priority },
  });

  await createPriorityHistory(params.id, user.id, complaint.priority as Priority, priority as Priority);

  return NextResponse.json({ success: true, data: updated });
}
