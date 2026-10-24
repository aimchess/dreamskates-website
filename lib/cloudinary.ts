// Cloudinary integration for DreamSkates Academy
// Cloud Name: cfkm0coe
// Unsigned Upload Preset: dreamskates

export const CLOUDINARY_CONFIG = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "cfkm0coe",
  uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "dreamskates",
  uploadUrl: "https://api.cloudinary.com/v1_1/cfkm0coe/image/upload",
};

export interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  original_filename: string;
}

export async function uploadImageToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);

  const response = await fetch(CLOUDINARY_CONFIG.uploadUrl, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData?.error?.message || "Failed to upload image to Cloudinary";
    console.error("Cloudinary upload error:", errorData);
    throw new Error(errorMessage);
  }

  const data: CloudinaryUploadResponse = await response.json();
  return data.secure_url;
}
