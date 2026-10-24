"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, Image as ImageIcon, X, Check, Loader2, Link2, ExternalLink } from "lucide-react";
import { uploadImageToCloudinary, CLOUDINARY_CONFIG } from "@/lib/cloudinary";

interface CloudinaryUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function CloudinaryUploader({
  value,
  onChange,
  label = "Blog Cover Image"
}: CloudinaryUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [manualUrl, setManualUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file (PNG, JPG, WEBP, AVIF).");
      return;
    }

    // Limit to 10MB
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("Image size must be less than 10MB.");
      return;
    }

    try {
      setIsUploading(true);
      setUploadError(null);
      const uploadedUrl = await uploadImageToCloudinary(file);
      onChange(uploadedUrl);
    } catch (err: any) {
      console.error("Upload failed:", err);
      setUploadError(err.message || "Failed to upload to Cloudinary. Check network and preset.");
    } finally {
      setIsUploading(false);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleManualUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualUrl.trim()) {
      onChange(manualUrl.trim());
      setShowUrlInput(false);
      setManualUrl("");
    }
  };

  const isCloudinaryUrl = value?.includes("cloudinary.com");

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
          <span>{label}</span>
        </label>
        <span className="text-[10px] font-bold text-slate-400">
          Cloudinary: <strong className="text-blue-600 font-extrabold">{CLOUDINARY_CONFIG.cloudName}</strong> (preset: {CLOUDINARY_CONFIG.uploadPreset})
        </span>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onFileChange}
        className="hidden"
      />

      {/* Preview if Image exists */}
      {value ? (
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 group">
          <div className="relative aspect-[16/9] w-full max-h-56 overflow-hidden">
            <img
              src={value}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            
            {/* Cloudinary Badge overlay */}
            <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-bold text-white flex items-center gap-1.5">
              {isCloudinaryUrl ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Cloudinary Hosted</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  <span>Local / External</span>
                </>
              )}
            </div>

            {/* Action Buttons Overlay */}
            <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="px-3.5 py-2 rounded-xl bg-white text-slate-900 font-black text-xs uppercase tracking-wider hover:bg-slate-100 transition-all flex items-center gap-1.5 shadow-lg cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5 text-blue-600" />
                <span>Replace</span>
              </button>

              <button
                type="button"
                onClick={() => onChange("")}
                className="px-3.5 py-2 rounded-xl bg-red-600 text-white font-black text-xs uppercase tracking-wider hover:bg-red-700 transition-all flex items-center gap-1.5 shadow-lg cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
          </div>

          <div className="p-2.5 bg-white border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span className="truncate max-w-[280px] font-mono text-[10px] text-slate-400">
              {value}
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-blue-600 font-bold hover:underline cursor-pointer shrink-0"
            >
              Upload New
            </button>
          </div>
        </div>
      ) : (
        /* Upload Drag & Drop Zone */
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !isUploading && fileInputRef.current?.click()}
          className={`relative rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
            isDragging
              ? "border-blue-500 bg-blue-50/60"
              : "border-slate-300 hover:border-blue-400 hover:bg-slate-50/60 bg-slate-50/30"
          }`}
        >
          {isUploading ? (
            <div className="py-4 space-y-2 flex flex-col items-center">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
              <p className="text-xs font-black uppercase tracking-wider text-slate-700">
                Uploading to Cloudinary...
              </p>
              <p className="text-[10px] text-slate-400">
                Sending to cloud &apos;{CLOUDINARY_CONFIG.cloudName}&apos; with preset &apos;{CLOUDINARY_CONFIG.uploadPreset}&apos;
              </p>
            </div>
          ) : (
            <div className="space-y-2 flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-xs">
                <UploadCloud className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-black text-slate-800 uppercase italic">
                Upload Cover via Cloudinary
              </h4>
              <p className="text-xs text-slate-500 max-w-xs">
                Drag &amp; drop an image here, or <span className="text-blue-600 font-bold">browse</span> from your computer.
              </p>
              <span className="text-[10px] font-medium text-slate-400">
                Preset: <strong>{CLOUDINARY_CONFIG.uploadPreset}</strong> • JPG, PNG, WEBP up to 10MB
              </span>
            </div>
          )}
        </div>
      )}

      {/* Error Message */}
      {uploadError && (
        <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between">
          <span>{uploadError}</span>
          <button type="button" onClick={() => setUploadError(null)}>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Option to toggle manual URL input */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-[11px] font-bold text-slate-500 hover:text-blue-600 flex items-center gap-1 cursor-pointer"
        >
          <Link2 className="w-3.5 h-3.5" />
          <span>{showUrlInput ? "Hide URL Input" : "Or paste image URL directly"}</span>
        </button>

        {/* Preset quick links */}
        <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
          <span>Presets:</span>
          {["/b1.avif", "/b2.jpg", "/10.webp", "/11.webp"].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChange(preset)}
              className="text-slate-600 hover:text-blue-600 underline font-mono text-[9px] cursor-pointer"
            >
              {preset.replace("/", "")}
            </button>
          ))}
        </div>
      </div>

      {showUrlInput && (
        <form onSubmit={handleManualUrlSubmit} className="flex gap-2 pt-1">
          <input
            type="url"
            placeholder="https://res.cloudinary.com/... or /image.webp"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer"
          >
            Apply
          </button>
        </form>
      )}
    </div>
  );
}
