"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

// shrink the picture in the browser (max 1200px) and return base64 text
const toBase64 = (file) => new Promise((resolve, reject) => {
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const k = Math.min(1, 1200 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = img.width * k; c.height = img.height * k;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    resolve(c.toDataURL("image/jpeg", 0.85).split(",")[1]);
  };
  img.onerror = reject;
  img.src = url;
});

// The file goes to our server, and the server uploads it to ImgBB (the API key stays secret)
export default function ImageUpload({ value, onChange }) {
  const [busy, setBusy] = useState(false);
  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBusy(true);
    try {
      const { url } = await api("/upload", { method: "POST", body: { image: await toBase64(file) } });
      onChange(url);
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err.message || "Image upload failed");
    }
    setBusy(false);
  };
  return (
    <div className="flex items-center gap-4 flex-wrap">
      {value && <img src={value} alt="preview" className="w-20 h-20 rounded-lg object-cover" />}
      <input type="file" accept="image/*" onChange={upload} disabled={busy} className="file-input file-input-bordered w-full max-w-xs" />
      {busy && <span className="loading loading-spinner text-primary" />}
    </div>
  );
}
