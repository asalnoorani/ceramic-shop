"use client";

export default function DeleteProductPage({ params }: any) {
  const id = Number(params.id);

  const handleDelete = async () => {
    const res = await fetch(`/api/admin/products/delete/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("محصول حذف شد");
      window.location.href = "/admin/products";
    } else {
      alert("خطا در حذف محصول");
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f3ec] flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-[#e3ddd2] max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-[#3f4f2f] mb-6">
          حذف محصول
        </h1>

        <p className="text-gray-700 mb-8">
          آیا از حذف این محصول مطمئن هستید؟
        </p>

        <div className="flex items-center justify-center gap-6">
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
          >
            حذف
          </button>

          <a
            href="/admin/products"
            className="bg-gray-300 text-black px-6 py-3 rounded-xl hover:bg-gray-400 transition"
          >
            انصراف
          </a>
        </div>
      </div>
    </main>
  );
}
