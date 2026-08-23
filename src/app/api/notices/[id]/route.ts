import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Admin access required" }, { status: 403 });
  }

  const { title, content, isImportant } = await request.json();

  const notice = await prisma.notice.findUnique({ where: { id: params.id } });
  if (!notice) {
    return NextResponse.json({ success: false, error: "Notice not found" }, { status: 404 });
  }

  const updated = await prisma.notice.update({
    where: { id: params.id },
    data: {
      ...(title && { title: title.trim() }),
      ...(content && { content: content.trim() }),
      ...(typeof isImportant === "boolean" && { isImportant }),
    },
    include: { author: { select: { id: true, name: true } } },
  });

  return NextResponse.json({ success: true, data: updated });
}
