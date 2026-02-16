import { prisma } from "@/lib/prisma";

type ProductsPageProps = {
  searchParams: {
    category?: string;
    sort?: "newest" | "cheap" | "expensive";
    min?: string;
    max?: string;
    stock?: "1";
  };
};

function buildQuery(current: URLSearchParams, patch: Record<string, string | null>) {
  const params = new URLSearchParams(current.toString());
  Object.entries(patch).forEach(([key, value]) => {
    if (value === null) params.delete(key);
    else params.set(key, value);
  });
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const categoryId = searchParams.category ? Number(searchParams.category) : null;
  const sort = searchParams.sort || "newest";
  const minPrice = searchParams.min ? Number(searchParams.min) : null;
  const maxPrice = searchParams.max ? Number(searchParams.max) : null;
  const inStock = searchParams.stock === "1";

  // گرفتن دسته‌ها
  let categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  // حذف دسته‌های ناخواسته
  categories = categories.filter(
    (c) => c.name !== "Ceramics" && c.name !== "سرامیکی"
  );

  // فیلتر اولیه
  const where: any = {};
  if (categoryId) where.categoryId = categoryId;
  if (inStock) where.inventory = { gt: 0 };

  // گرفتن محصولات + آخرین قیمت + عکس‌ها
  const rawProducts = await prisma.product.findMany({
    where,
    orderBy: { id: "desc" },
    include: {
      price: {
        orderBy: { id: "desc" },
        take: 1,
      },
      reviews: true,
      discount: true,
      ProductImage: {
        orderBy: { sortOrder: "asc" },
        take: 1,
      },
    },
  });

  // تبدیل به ساختار قابل استفاده
  let products = rawProducts
    .map((p) => {
      const currentPrice = p.price[0]?.amount ?? 0;

      if (minPrice && currentPrice < minPrice) return null;
      if (maxPrice && currentPrice > maxPrice) return null;

      const avgRating =
        p.reviews.length > 0
          ? p.reviews.reduce((a, b) => a + b.rating, 0) / p.reviews.length
          : 0;

      const activeDiscount = p.discount.find((d) => d.isActive);

      const finalPrice = activeDiscount
        ? currentPrice - activeDiscount.discountAmount
        : currentPrice;

      return {
        id: p.id,
        name: p.name,
        description: p.description,
        imageUrl: p.ProductImage[0]?.url || p.imageUrl, 
        inventory: p.inventory,
        price: currentPrice,
        finalPrice,
        discount: activeDiscount?.discountAmount || 0,
        rating: avgRating,
      };
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);

  // مرتب‌سازی
  if (sort === "cheap") {
    products.sort((a, b) => a.finalPrice - b.finalPrice);
  } else if (sort === "expensive") {
    products.sort((a, b) => b.finalPrice - a.finalPrice);
  }

  // ساخت پارامترهای پایه
  const baseParams = new URLSearchParams();
  if (searchParams.category) baseParams.set("category", searchParams.category);
  if (searchParams.min) baseParams.set("min", searchParams.min);
  if (searchParams.max) baseParams.set("max", searchParams.max);
  if (searchParams.stock) baseParams.set("stock", searchParams.stock);
  if (searchParams.sort) baseParams.set("sort", searchParams.sort);

  return (
    <main className="bg-[#f7f3ec] min-h-screen px-6 py-16">

      {/* HEADER */}
      <header className="max-w-7xl mx-auto mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-[#3f4f2f] mb-2">
            محصولات سرامیکی
          </h1>
          <p className="text-sm text-gray-600 max-w-md leading-relaxed">
            ظروف دست‌ساز سرامیکی با الهام از هنر اصیل. می‌توانید بر اساس دسته‌بندی، قیمت و موجودی فیلتر کنید.
          </p>
        </div>

        {/* مرتب‌سازی */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-700">مرتب‌سازی:</span>
          <div className="flex gap-2">
            {[
              { key: "newest", label: "جدیدترین" },
              { key: "cheap", label: "ارزان‌ترین" },
              { key: "expensive", label: "گران‌ترین" },
            ].map((opt) => (
              <a
                key={opt.key}
                href={buildQuery(baseParams, { sort: opt.key })}
                className={`px-3 py-1.5 rounded-full text-xs border transition ${
                  sort === opt.key
                    ? "bg-[#3f4f2f] text-white border-[#3f4f2f]"
                    : "bg-white text-[#3f4f2f] border-[#d6d1c7] hover:bg-[#f0ebe0]"
                }`}
              >
                {opt.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[220px,1fr] gap-10">

        {/* SIDEBAR */}
        <aside className="bg-white border border-[#e3ddd2] rounded-xl p-4 h-fit shadow-sm w-[220px]">

          <h2 className="text-base font-bold text-[#3f4f2f] mb-4">فیلترها</h2>

          {/* دسته‌بندی */}
          <section className="mb-5">
            <p className="text-xs font-semibold text-[#3f4f2f] mb-2">دسته‌بندی</p>

            <ul className="space-y-1 text-xs">

              {/* همه محصولات */}
              <li>
                <a
                  href={buildQuery(baseParams, { category: null })}
                  className={`block px-3 py-1.5 rounded-md transition ${
                    !categoryId
                      ? "bg-[#3f4f2f] text-white"
                      : "text-[#3f4f2f] hover:bg-[#f5f1e7]"
                  }`}
                >
                  همه محصولات
                </a>
              </li>

              {/* دسته‌ها */}
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={buildQuery(baseParams, { category: String(cat.id) })}
                    className={`block px-3 py-1.5 rounded-md transition ${
                      categoryId === cat.id
                        ? "bg-[#3f4f2f] text-white"
                        : "text-[#3f4f2f] hover:bg-[#f5f1e7]"
                    }`}
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* قیمت */}
          <section className="mb-5">
            <p className="text-xs font-semibold text-[#3f4f2f] mb-2">محدوده قیمت</p>

            <form className="space-y-2 text-xs" action="/products" method="GET">
              {searchParams.category && (
                <input type="hidden" name="category" value={searchParams.category} />
              )}
              {searchParams.sort && (
                <input type="hidden" name="sort" value={searchParams.sort} />
              )}
              {searchParams.stock && (
                <input type="hidden" name="stock" value={searchParams.stock} />
              )}

              <div className="flex gap-2">
                <input
                  type="number"
                  name="min"
                  defaultValue={searchParams.min}
                  placeholder="حداقل"
                  className="w-1/2 border border-[#d6d1c7] rounded-md px-2 py-1.5 text-xs"
                />
                <input
                  type="number"
                  name="max"
                  defaultValue={searchParams.max}
                  placeholder="حداکثر"
                  className="w-1/2 border border-[#d6d1c7] rounded-md px-2 py-1.5 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#3f4f2f] text-[#f7f3ec] py-1.5 rounded-md text-xs font-semibold hover:bg-[#2f3b23] transition"
              >
                اعمال
              </button>
            </form>
          </section>

          {/* موجودی */}
          <section className="mb-5">
            <p className="text-xs font-semibold text-[#3f4f2f] mb-2">موجودی</p>

            <a
              href={buildQuery(baseParams, { stock: inStock ? null : "1" })}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs border transition ${
                inStock
                  ? "bg-[#3f4f2f] text-white border-[#3f4f2f]"
                  : "bg-white text-[#3f4f2f] border-[#d6d1c7] hover:bg-[#f5f1e7]"
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full border ${
                  inStock ? "bg-[#f7f3ec] border-[#f7f3ec]" : "border-[#3f4f2f]"
                }`}
              />
              فقط موجود
            </a>
          </section>

          {/* ریست */}
          <section>
            <a
              href="/products"
              className="block w-full text-center text-[11px] text-gray-600 underline underline-offset-4 hover:text-[#3f4f2f]"
            >
              حذف همه فیلترها
            </a>
          </section>
        </aside>

        {/* PRODUCTS LIST */}
        <section className="flex flex-col gap-6">

          <p className="text-sm text-gray-700">
            {products.length > 0 ? (
              <>
                <span className="font-bold">{products.length}</span> محصول یافت شد
              </>
            ) : (
              "هیچ محصولی یافت نشد"
            )}
          </p>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {products.map((p) => (
                <a
                  key={p.id}
                  href={`/products/${p.id}`}
                  className="bg-white border border-[#e3ddd2] rounded-2xl p-4 shadow-sm hover:shadow-lg transition group flex flex-col"
                >
                  <div className="relative mb-4">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className="w-full h-56 object-cover rounded-xl group-hover:scale-[1.03] transition"
                    />

                    {p.discount > 0 && (
                      <span className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-lg text-xs">
                        تخفیف {p.discount.toLocaleString()} تومان
                      </span>
                    )}

                    {p.inventory === 0 && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-lg text-xs">
                        ناموجود
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-[#3f4f2f] mb-1 line-clamp-1">
                    {p.name}
                  </h3>

                  <p className="text-xs text-gray-600 mb-3 line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>

                  {/* قیمت */}
                  <div className="mt-auto flex items-center justify_between">
                    <div>
                      {p.discount > 0 ? (
                        <>
                          <p className="text-base font-bold text-red-600">
                            {p.finalPrice.toLocaleString()} تومان
                          </p>
                          <p className="text-xs text-gray-500 line-through">
                            {p.price.toLocaleString()} تومان
                          </p>
                        </>
                      ) : (
                        <p className="text-base font-bold text-[#3f4f2f]">
                          {p.price.toLocaleString()} تومان
                        </p>
                      )}
                    </div>

                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        p.inventory > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {p.inventory > 0
                        ? `${p.inventory} عدد موجود`
                        : "ناموجود"}
                    </span>
                  </div>

                  {/* امتیاز */}
                  {p.rating > 0 && (
                    <p className="text-xs text-yellow-600 mt-2">
                      ⭐ {p.rating.toFixed(1)} / 5
                    </p>
                  )}
                </a>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#e3ddd2] rounded-2xl p-10 text-center text-sm text-gray-600">
              <p className="mb-3">هیچ محصولی با این فیلترها پیدا نشد.</p>
              <a
                href="/products"
                className="text-[#3f4f2f] font-semibold underline underline-offset-4"
              >
                بازنشانی فیلترها
              </a>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
