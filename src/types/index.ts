// User
export type UserRole = "RESIDENT" | "ADMIN";

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  flatNumber: string;
  phone: string | null;
}

// Complaint
export type ComplaintStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";
export type Priority = "LOW" | "MEDIUM" | "HIGH";
export type ComplaintCategory =
  | "PLUMBING"
  | "ELECTRICAL"
  | "WATER_SUPPLY"
  | "ELEVATOR"
  | "CLEANING"
  | "SECURITY"
  | "PARKING"
  | "PEST_CONTROL"
  | "NEIGHBOUR"
  | "COMMON_AREA"
  | "STRUCTURAL"
  | "FIRE_SAFETY"
  | "OTHER";

export const VALID_STATUSES: ComplaintStatus[] = ["OPEN", "IN_PROGRESS", "RESOLVED"];
export const VALID_PRIORITIES: Priority[] = ["LOW", "MEDIUM", "HIGH"];
export const VALID_CATEGORIES: ComplaintCategory[] = [
  "PLUMBING", "ELECTRICAL", "WATER_SUPPLY", "ELEVATOR",
  "CLEANING", "SECURITY", "PARKING", "PEST_CONTROL",
  "NEIGHBOUR", "COMMON_AREA", "STRUCTURAL", "FIRE_SAFETY", "OTHER"
];

export const CATEGORY_LABELS: Record<ComplaintCategory, string> = {
  PLUMBING: "Plumbing",
  ELECTRICAL: "Electrical",
  WATER_SUPPLY: "Water Supply",
  ELEVATOR: "Elevator/Lift",
  CLEANING: "Cleaning",
  SECURITY: "Security",
  PARKING: "Parking",
  PEST_CONTROL: "Pest & Insects",
  NEIGHBOUR: "Neighbour Disturbance",
  COMMON_AREA: "Common Area",
  STRUCTURAL: "Structural",
  FIRE_SAFETY: "Fire Safety",
  OTHER: "Other",
};

export const STATUS_LABELS: Record<ComplaintStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

// Valid lifecycle transitions
export const VALID_TRANSITIONS: Record<ComplaintStatus, ComplaintStatus[]> = {
  OPEN: ["IN_PROGRESS"],
  IN_PROGRESS: ["RESOLVED"],
  RESOLVED: [],
};

// Complaint History
export type HistoryAction = "CREATED" | "STATUS_CHANGE" | "PRIORITY_CHANGE";

// Notification
export type NotificationType = "STATUS_CHANGE" | "COMPLAINT_RESOLVED" | "IMPORTANT_NOTICE";

// API Response
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
