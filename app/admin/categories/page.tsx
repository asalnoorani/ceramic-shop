import { prisma } from "@/lib/prisma";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { id: "desc" },
  });

  return (
    <main className="min-h-screen bg-[#f7f3ec]">
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-bold text-[#3f4f2f]">
            مدیریت دسته‌بندی‌ها
          </h1>

          <a
            href="/admin/categories/create"
            className="bg-[#3f4f2f] text-white px-6 py-3 rounded-xl hover:bg-[#2f3b23] transition"
          >
            افزودن دسته‌بندی جدید
          </a>
        </div>

        {categories.length === 0 && (
          <p className="text-gray-600 text-lg">هیچ دسته‌بندی ثبت نشده است.</p>
        )}

        <div className="space-y-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white border border-[#e3ddd2] p-5 rounded-xl shadow-sm flex items-center justify-between"
            >
              <p className="text-lg font-bold text-[#3f4f2f]">{cat.name}</p>

              <div className="flex items-center gap-6">
                <a
                  href={`/admin/categories/edit/${cat.id}`}
                  className="text-blue-600 font-bold"
                >
                  ویرایش
                </a>

                <a
                  href={`/admin/categories/delete/${cat.id}`}
                  className="text-red-600 font-bold"
                >
                  حذف
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
