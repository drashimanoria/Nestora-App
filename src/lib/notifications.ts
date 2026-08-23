import { prisma } from "./db";
import { NotificationType } from "@/types";

export async function createNotification(params: {
  recipientId: string;
  type: NotificationType;
  title: string;
  message: string;
  relatedComplaintId?: string;
  relatedNoticeId?: string;
}) {
  return prisma.notification.create({
    data: {
      recipientId: params.recipientId,
      type: params.type,
      title: params.title,
      message: params.message,
      relatedComplaintId: params.relatedComplaintId || null,
      relatedNoticeId: params.relatedNoticeId || null,
    },
  });
}

export async function createStatusChangeNotification(
  recipientId: string,
  complaintNumber: string,
  newStatus: string,
  complaintId: string
) {
  return createNotification({
    recipientId,
    type: "STATUS_CHANGE",
    title: `Complaint ${complaintNumber} updated`,
    message: `Your complaint status changed to ${newStatus.replace("_", " ").toLowerCase()}.`,
    relatedComplaintId: complaintId,
  });
}

export async function createComplaintResolvedNotification(
  recipientId: string,
  complaintNumber: string,
  complaintId: string
) {
  return createNotification({
    recipientId,
    type: "COMPLAINT_RESOLVED",
    title: `Complaint ${complaintNumber} resolved`,
    message: `Your complaint has been resolved. Thank you for your patience.`,
    relatedComplaintId: complaintId,
  });
}

export async function createImportantNoticeNotification(
  recipientIds: string[],
  noticeTitle: string,
  noticeId: string
) {
  const notifications = recipientIds.map((recipientId) => ({
    recipientId,
    type: "IMPORTANT_NOTICE" as NotificationType,
    title: "New important notice",
    message: noticeTitle,
    relatedNoticeId: noticeId,
  }));

  return prisma.notification.createMany({ data: notifications });
}
