import { prisma } from "@/lib/prisma";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { id: "desc" },
    select: {
      id: true,
      name: true,
      description: true,
      imageUrl: true,
      price: true,        
    },
  });

  return (
    <main className="min-h-screen bg-[#f7f3ec]">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-bold text-[#3f4f2f]">
            مدیریت محصولات
          </h1>

          <a
            href="/admin/products/create"
            className="bg-[#3f4f2f] text-white px-6 py-3 rounded-xl hover:bg-[#2f3b23] transition"
          >
            افزودن محصول جدید
          </a>
        </div>

        {products.length === 0 && (
          <p className="text-gray-600 text-lg">هیچ محصولی ثبت نشده است.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-[#e3ddd2] rounded-2xl p-5 shadow-sm"
            >
              <img
                src={p.imageUrl}
                alt={p.name}
                className="w-full h-56 object-cover rounded-xl"
              />

              <h2 className="text-xl font-bold text-[#3f4f2f] mt-4">
                {p.name}
              </h2>

              <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                {p.description}
              </p>

              <p className="text-lg font-bold text-[#3f4f2f] mt-4">
                {p.price.toLocaleString()} تومان
              </p>

              <div className="flex items-center justify-between mt-5">
                <a
                  href={`/admin/products/edit/${p.id}`}
                  className="text-blue-600 font-bold"
                >
                  ویرایش
                </a>

                <a
                  href={`/admin/products/delete/${p.id}`}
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
