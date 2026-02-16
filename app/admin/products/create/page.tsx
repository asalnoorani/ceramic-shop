"use client";

import { useState } from "react";

export default function CreateProductPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/admin/products/create", {
      method: "POST",
      body: JSON.stringify({
        name,
        description,
        price: Number(price),
        imageUrl,
      }),
    });

    if (res.ok) {
      alert("محصول با موفقیت اضافه شد");
      window.location.href = "/admin/products";
    } else {
      alert("خطا در ثبت محصول");
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f3ec]">
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-[#3f4f2f] mb-10">
          افزودن محصول جدید
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-[#e3ddd2]">

          <div>
            <label className="block mb-2 font-bold">نام محصول</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-bold">توضیحات</label>
            <textarea
              className="w-full p-3 border rounded-xl h-32"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-bold">قیمت (تومان)</label>
            <input
              type="number"
              className="w-full p-3 border rounded-xl"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-bold">آدرس تصویر</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#3f4f2f] text-white py-4 rounded-xl text-lg hover:bg-[#2f3b23] transition"
          >
            ثبت محصول
          </button>
        </form>
      </section>
    </main>
  );
}
