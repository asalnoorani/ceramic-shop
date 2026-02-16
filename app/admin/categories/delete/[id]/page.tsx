"use client";

export default function DeleteCategoryPage({ params }: any) {
  const id = Number(params.id);

  const handleDelete = async () => {
    const res = await fetch(`/api/admin/categories/delete/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("دسته‌بندی حذف شد");
      window.location.href = "/admin/categories";
    } else {
      alert("خطا در حذف دسته‌بندی");
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f3ec] flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-[#e3ddd2] max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-[#3f4f2f] mb-6">
          حذف دسته‌بندی
        </h1>

        <p className="text-gray-700 mb-8">
          آیا از حذف این دسته‌بندی مطمئن هستید؟
        </p>

        <div className="flex items-center justify-center gap-6">
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
          >
            حذف
          </button>

          <a
            href="/admin/categories"
            className="bg-gray-300 text-black px-6 py-3 rounded-xl hover:bg-gray-400 transition"
          >
            انصراف
          </a>
        </div>
      </div>
    </main>
  );
}
