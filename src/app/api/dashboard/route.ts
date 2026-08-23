import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getOverdueThreshold } from "@/lib/complaints";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Admin access required" }, { status: 403 });
  }

  const thresholdDays = await getOverdueThreshold();
  const thresholdDate = new Date();
  thresholdDate.setDate(thresholdDate.getDate() - thresholdDays);

  const [
    total,
    open,
    inProgress,
    resolved,
    overdue,
    byCategory,
    byPriority,
    recentActivity,
  ] = await Promise.all([
    prisma.complaint.count(),
    prisma.complaint.count({ where: { status: "OPEN" } }),
    prisma.complaint.count({ where: { status: "IN_PROGRESS" } }),
    prisma.complaint.count({ where: { status: "RESOLVED" } }),
    prisma.complaint.count({
      where: {
        status: { not: "RESOLVED" },
        createdAt: { lt: thresholdDate },
      },
    }),
    prisma.complaint.groupBy({
      by: ["category"],
      _count: true,
      orderBy: { _count: { category: "desc" } },
    }),
    prisma.complaint.groupBy({
      by: ["priority"],
      _count: true,
    }),
    prisma.complaintHistory.findMany({
      take: 20,
      orderBy: { createdAt: "desc" },
      include: {
        complaint: { select: { complaintNumber: true } },
        actor: { select: { name: true, role: true } },
      },
    }),
  ]);

  // Complaint trend (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const recentComplaints = await prisma.complaint.findMany({
    where: { createdAt: { gte: thirtyDaysAgo } },
    select: { createdAt: true, status: true },
  });

  // Group by day
  const trendMap: Record<string, { created: number; resolved: number }> = {};
  for (let i = 0; i < 30; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    trendMap[key] = { created: 0, resolved: 0 };
  }

  recentComplaints.forEach((c) => {
    const key = c.createdAt.toISOString().split("T")[0];
    if (trendMap[key]) trendMap[key].created++;
  });

  const resolvedComplaints = await prisma.complaint.findMany({
    where: {
      status: "RESOLVED",
      resolvedAt: { gte: thirtyDaysAgo },
    },
    select: { resolvedAt: true },
  });

  resolvedComplaints.forEach((c) => {
    if (c.resolvedAt) {
      const key = c.resolvedAt.toISOString().split("T")[0];
      if (trendMap[key]) trendMap[key].resolved++;
    }
  });

  const trend = Object.entries(trendMap)
    .map(([date, data]) => ({ date, ...data }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // Overdue by category
  const overdueByCategory = await prisma.complaint.groupBy({
    by: ["category"],
    _count: true,
    where: {
      status: { not: "RESOLVED" },
      createdAt: { lt: thresholdDate },
    },
    orderBy: { _count: { category: "desc" } },
  });

  // Total residents
  const totalResidents = await prisma.user.count({ where: { role: "RESIDENT" } });

  return NextResponse.json({
    success: true,
    data: {
      total,
      open,
      inProgress,
      resolved,
      overdue,
      totalResidents,
      byCategory,
      byPriority,
      overdueByCategory,
      trend,
      recentActivity,
      thresholdDays,
    },
  });
}
