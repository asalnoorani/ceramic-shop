"use client";

import { useState } from "react";

export default function NewProductPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.target);

    await fetch("/api/products", {
      method: "POST",
      body: JSON.stringify({
        name: form.get("name"),
        description: form.get("description"),
        imageUrl: form.get("imageUrl"),
        inventory: Number(form.get("inventory")),
        categoryId: Number(form.get("categoryId")),
        price: Number(form.get("price")),
      }),
    });

    setLoading(false);
    alert("محصول با موفقیت اضافه شد");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">افزودن محصول جدید</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        <input name="name" placeholder="نام محصول" className="border p-2 w-full" />
        <textarea name="description" placeholder="توضیحات" className="border p-2 w-full" />
        <input name="imageUrl" placeholder="آدرس تصویر" className="border p-2 w-full" />
        <input name="inventory" placeholder="موجودی" type="number" className="border p-2 w-full" />
        <input name="categoryId" placeholder="شناسه دسته‌بندی" type="number" className="border p-2 w-full" />
        <input name="price" placeholder="قیمت" type="number" className="border p-2 w-full" />

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "در حال ذخیره..." : "ذخیره محصول"}
        </button>
      </form>
    </div>
  );
}
