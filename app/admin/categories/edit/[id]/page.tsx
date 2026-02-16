"use client";

import { useEffect, useState } from "react";

export default function EditCategoryPage({ params }: any) {
  const id = Number(params.id);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategory() {
      const res = await fetch(`/api/admin/categories/${id}`);
      const data = await res.json();

      setName(data.name);
      setLoading(false);
    }

    fetchCategory();
  }, [id]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch(`/api/admin/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name }),
    });

    if (res.ok) {
      alert("دسته‌بندی با موفقیت ویرایش شد");
      window.location.href = "/admin/categories";
    } else {
      alert("خطا در ویرایش دسته‌بندی");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">در حال بارگذاری...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f3ec]">
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-[#3f4f2f] mb-10">
          ویرایش دسته‌بندی
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-[#e3ddd2]"
        >
          <div>
            <label className="block mb-2 font-bold">نام دسته‌بندی</label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#3f4f2f] text-white py-4 rounded-xl text-lg hover:bg-[#2f3b23] transition"
          >
            ذخیره تغییرات
          </button>
        </form>
      </section>
    </main>
  );
}
