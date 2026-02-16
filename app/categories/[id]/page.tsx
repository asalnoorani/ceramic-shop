import { prisma } from "@/lib/prisma";

interface CategoryPageProps {
  params: { id: string };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const id = Number(params.id);

  const category = await prisma.category.findUnique({
    where: { id },
    include: {
      products: {
        select: {
          id: true,
          name: true,
          description: true,
          imageUrl: true,
          price: true, 
        },
      },
    },
  });

  if (!category) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">دسته‌بندی یافت نشد.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f3ec]">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-[#3f4f2f] mb-10">
          {category.name}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {category.products.map((p) => (
            <a
              key={p.id}
              href={`/products/${p.id}`}
              className="block bg-white border border-[#e3ddd2] rounded-2xl p-5 shadow-sm hover:shadow-md transition"
            >
              <img
                src={p.imageUrl}
                alt={p.name}
                className="w-full h-64 object-cover rounded-xl"
              />

              <h2 className="text-lg font-bold text-[#3f4f2f] mt-4">
                {p.name}
              </h2>

              <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                {p.description}
              </p>

              <p className="text-lg font-bold text-[#3f4f2f] mt-4">
                {p.price.toLocaleString()} تومان
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
