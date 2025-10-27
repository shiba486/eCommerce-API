// src/helpers/cloudinary.ts
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import { logger } from "@/lib/winston";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadOnCloudinary = async (filePath: string): Promise<string> => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "ecommerce_uploads",
      resource_type: "auto",
    });

    fs.unlink(filePath, (err) => {
      if (err) logger.warn(`Failed to delete local file: ${filePath}`);
    });

    return result.secure_url;
  } catch (error) {
    fs.unlink(filePath, () => {});
    logger.error("Cloudinary upload failed", error);
    throw new Error("Failed to upload file to Cloudinary");
  }
};

// ✅ Generate a default avatar using a placeholder service
export const generateDefaultAvatar = (fullName: string): string => {
  // Using https://ui-avatars.com (no API key needed)
  const encodedName = encodeURIComponent(fullName);
  return `https://ui-avatars.com/api/?name=${encodedName}&background=random&color=fff&size=256`;
};
