import { prisma } from "./db";
import { ComplaintStatus, Priority, VALID_TRANSITIONS } from "@/types";

// Generate next complaint number: SM-XXXX
export async function generateComplaintNumber(): Promise<string> {
  const last = await prisma.complaint.findFirst({
    orderBy: { complaintNumber: "desc" },
  });

  let nextNum = 1;
  if (last) {
    const match = last.complaintNumber.match(/SM-(\d+)/);
    if (match) {
      nextNum = parseInt(match[1], 10) + 1;
    }
  }

  return `SM-${String(nextNum).padStart(4, "0")}`;
}

// Validate status transition
export function canTransitionStatus(
  currentStatus: ComplaintStatus,
  newStatus: ComplaintStatus
): boolean {
  return VALID_TRANSITIONS[currentStatus]?.includes(newStatus) ?? false;
}

// Get overdue threshold from settings
export async function getOverdueThreshold(): Promise<number> {
  const setting = await prisma.systemSetting.findUnique({
    where: { key: "OVERDUE_THRESHOLD_DAYS" },
  });
  return setting ? parseInt(setting.value, 10) : 3;
}

// Create history entry for status change
export async function createStatusHistory(
  complaintId: string,
  actorId: string,
  oldStatus: ComplaintStatus,
  newStatus: ComplaintStatus,
  note?: string
) {
  return prisma.complaintHistory.create({
    data: {
      complaintId,
      actorId,
      action: "STATUS_CHANGE",
      oldStatus,
      newStatus,
      note: note || null,
    },
  });
}

// Create history entry for priority change
export async function createPriorityHistory(
  complaintId: string,
  actorId: string,
  oldPriority: Priority,
  newPriority: Priority
) {
  return prisma.complaintHistory.create({
    data: {
      complaintId,
      actorId,
      action: "PRIORITY_CHANGE",
      oldPriority,
      newPriority,
    },
  });
}

// Create history entry for complaint creation
export async function createCreationHistory(
  complaintId: string,
  actorId: string
) {
  return prisma.complaintHistory.create({
    data: {
      complaintId,
      actorId,
      action: "CREATED",
      newStatus: "OPEN",
      note: "Complaint created",
    },
  });
}
