"use client";

import { useState } from "react";

type Props = {
  params: { id: string };
};

export default function UploadImagesPage({ params }: Props) {
  const productId = Number(params.id);
  const [files, setFiles] = useState<FileList | null>(null);

  async function uploadImages() {
    if (!files) return;

    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const { url } = await uploadRes.json();

      await fetch("/api/product-images", {
        method: "POST",
        body: JSON.stringify({
          productId,
          url,
          alt: file.name,
          sortOrder: 1,
        }),
      });
    }

    alert("عکس‌ها با موفقیت آپلود شدند");
  }

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-6">آپلود عکس برای محصول #{productId}</h1>

      <input type="file" multiple onChange={(e) => setFiles(e.target.files)} />

      <button
        onClick={uploadImages}
        className="px-6 py-3 bg-[#3f4f2f] text-white rounded-lg mt-4"
      >
        آپلود عکس‌ها
      </button>
    </main>
  );
}
