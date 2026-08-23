import { v2 as cloudinary } from "cloudinary";

// Only configure if credentials are available
if (
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_CLOUD_NAME !== "placeholder"
) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

export async function uploadToCloudinary(
  fileBuffer: Buffer,
  folder: string,
  filename: string
): Promise<{ url: string; publicId: string } | null> {
  // If Cloudinary not configured, return null
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    process.env.CLOUDINARY_CLOUD_NAME === "placeholder"
  ) {
    console.log("[Cloudinary] Not configured. Skipping upload.");
    return null;
  }

  return new Promise((resolve) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `society-maintenance/${folder}`,
        public_id: filename.replace(/\.[^.]+$/, ""),
        transformation: [
          { width: 1200, crop: "limit" },
          { quality: "auto" },
        ],
      },
      (error, result) => {
        if (error || !result) {
          console.error("[Cloudinary] Upload failed:", error);
          resolve(null);
        } else {
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      }
    );

    uploadStream.end(fileBuffer);
  });
}
