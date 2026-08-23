import { format, formatDistanceToNow, isPast, addDays } from "date-fns";
import { ComplaintStatus, Priority } from "@/types";

export function formatDate(date: Date | string): string {
  return format(new Date(date), "dd MMM yyyy, h:mm a");
}

export function formatDateShort(date: Date | string): string {
  return format(new Date(date), "dd MMM yyyy");
}

export function timeAgo(date: Date | string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function isOverdue(
  createdAt: Date | string,
  status: ComplaintStatus,
  thresholdDays: number
): boolean {
  if (status === "RESOLVED") return false;
  const deadline = addDays(new Date(createdAt), thresholdDays);
  return isPast(deadline);
}

export function daysOverdue(
  createdAt: Date | string,
  thresholdDays: number
): number {
  const deadline = addDays(new Date(createdAt), thresholdDays);
  const now = new Date();
  if (now <= deadline) return 0;
  return Math.floor(
    (now.getTime() - deadline.getTime()) / (1000 * 60 * 60 * 24)
  );
}

export function priorityColor(priority: Priority): string {
  switch (priority) {
    case "HIGH":
      return "text-red-600 bg-red-50";
    case "MEDIUM":
      return "text-amber-600 bg-amber-50";
    case "LOW":
      return "text-emerald-600 bg-emerald-50";
    default:
      return "text-gray-600 bg-gray-50";
  }
}

export function statusColor(status: ComplaintStatus): string {
  switch (status) {
    case "OPEN":
      return "text-blue-600 bg-blue-50";
    case "IN_PROGRESS":
      return "text-amber-600 bg-amber-50";
    case "RESOLVED":
      return "text-emerald-600 bg-emerald-50";
    default:
      return "text-gray-600 bg-gray-50";
  }
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Password must be at least 8 characters";
  if (!/[a-zA-Z]/.test(password)) return "Password must contain at least one letter";
  if (!/[0-9]/.test(password)) return "Password must contain at least one number";
  return null;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}
