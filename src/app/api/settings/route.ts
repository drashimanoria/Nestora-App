import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Admin access required" }, { status: 403 });
  }

  const settings = await prisma.systemSetting.findMany();
  const settingsMap: Record<string, string> = {};
  settings.forEach((s) => { settingsMap[s.key] = s.value; });

  return NextResponse.json({
    success: true,
    data: {
      overdueThresholdDays: parseInt(settingsMap["OVERDUE_THRESHOLD_DAYS"] || "3", 10),
    },
  });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Admin access required" }, { status: 403 });
  }

  const { overdueThresholdDays } = await request.json();

  if (overdueThresholdDays !== undefined) {
    const val = parseInt(overdueThresholdDays, 10);
    if (isNaN(val) || val < 1 || val > 30) {
      return NextResponse.json(
        { success: false, error: "Overdue threshold must be between 1 and 30 days" },
        { status: 400 }
      );
    }

    await prisma.systemSetting.upsert({
      where: { key: "OVERDUE_THRESHOLD_DAYS" },
      update: { value: String(val) },
      create: { key: "OVERDUE_THRESHOLD_DAYS", value: String(val) },
    });
  }

  return NextResponse.json({ success: true, message: "Settings updated" });
}
