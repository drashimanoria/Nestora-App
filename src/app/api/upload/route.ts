import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { uploadToCloudinary } from "@/lib/cloudinary";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const complaintId = formData.get("complaintId") as string | null;

    if (!file || !complaintId) {
      return NextResponse.json(
        { success: false, error: "File and complaintId are required" },
        { status: 400 }
      );
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: "Only JPEG, PNG, WebP, and GIF images are allowed" },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: "File size must be less than 5MB" },
        { status: 400 }
      );
    }

    // Check complaint exists and belongs to user
    const complaint = await prisma.complaint.findUnique({ where: { id: complaintId } });
    if (!complaint) {
      return NextResponse.json({ success: false, error: "Complaint not found" }, { status: 404 });
    }

    if (complaint.residentId !== user.id) {
      return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
    }

    // Check attachment limit
    const attachmentCount = await prisma.complaintAttachment.count({
      where: { complaintId },
    });
    if (attachmentCount >= 5) {
      return NextResponse.json(
        { success: false, error: "Maximum 5 photos per complaint" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Cloudinary
    const result = await uploadToCloudinary(buffer, complaintId, file.name);

    if (!result) {
      // Cloudinary not configured - store as placeholder
      const attachment = await prisma.complaintAttachment.create({
        data: {
          complaintId,
          fileUrl: `https://placeholder.example.com/${file.name}`,
          filename: file.name,
          fileSize: file.size,
          mimeType: file.type,
        },
      });
      return NextResponse.json({ success: true, data: attachment });
    }

    const attachment = await prisma.complaintAttachment.create({
      data: {
        complaintId,
        fileUrl: result.url,
        filename: file.name,
        fileSize: file.size,
        mimeType: file.type,
      },
    });

    return NextResponse.json({ success: true, data: attachment }, { status: 201 });
  } catch (error) {
    console.error("[Upload]", error);
    return NextResponse.json(
      { success: false, error: "Upload failed" },
      { status: 500 }
    );
  }
}
