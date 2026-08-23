import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { canTransitionStatus, createStatusHistory } from "@/lib/complaints";
import { createStatusChangeNotification, createComplaintResolvedNotification } from "@/lib/notifications";
import { sendStatusUpdateEmail } from "@/lib/email";
import { ComplaintStatus } from "@/types";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Admin access required" }, { status: 403 });
  }

  const { status: newStatus, note } = await request.json();

  if (!newStatus || !["OPEN", "IN_PROGRESS", "RESOLVED"].includes(newStatus)) {
    return NextResponse.json(
      { success: false, error: "Valid status required (OPEN, IN_PROGRESS, RESOLVED)" },
      { status: 400 }
    );
  }

  const complaint = await prisma.complaint.findUnique({
    where: { id: params.id },
    include: { resident: { select: { id: true, name: true, email: true } } },
  });

  if (!complaint) {
    return NextResponse.json({ success: false, error: "Complaint not found" }, { status: 404 });
  }

  if (!canTransitionStatus(complaint.status as ComplaintStatus, newStatus as ComplaintStatus)) {
    return NextResponse.json(
      { success: false, error: `Cannot transition from ${complaint.status} to ${newStatus}` },
      { status: 400 }
    );
  }

  const updateData: Record<string, unknown> = { status: newStatus };
  if (newStatus === "RESOLVED") {
    updateData.resolvedAt = new Date();
  }

  const updatedComplaint = await prisma.complaint.update({
    where: { id: params.id },
    data: updateData,
  });

  await createStatusHistory(
    params.id,
    user.id,
    complaint.status as ComplaintStatus,
    newStatus as ComplaintStatus,
    note
  );

  const statusLabel = newStatus.replace("_", " ").toLowerCase();

  // Create in-app notifications (fire and forget — fast)
  createStatusChangeNotification(
    complaint.residentId,
    complaint.complaintNumber,
    statusLabel,
    params.id
  ).catch(console.error);

  if (newStatus === "RESOLVED") {
    createComplaintResolvedNotification(
      complaint.residentId,
      complaint.complaintNumber,
      params.id
    ).catch(console.error);
  }

  // Send email — AWAIT it so response includes email status
  const t0 = Date.now();
  let emailSent = false;

  try {
    emailSent = await sendStatusUpdateEmail(
      complaint.resident.email,
      complaint.resident.name,
      complaint.title,
      complaint.complaintNumber,
      statusLabel,
      note,
      params.id
    );
  } catch (err) {
    console.error("[StatusUpdate] Email failed:", err);
  }

  const elapsed = Date.now() - t0;
  console.log(`[StatusUpdate] ${complaint.complaintNumber} → ${statusLabel} | email: ${emailSent ? "sent" : "failed"} (${elapsed}ms)`);

  return NextResponse.json({
    success: true,
    data: updatedComplaint,
    meta: { emailSent, emailMs: elapsed },
  });
}
