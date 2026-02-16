import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    take: 6,
    orderBy: { id: "desc" },
    select: {
      id: true,
      name: true,
      description: true,
      imageUrl: true,
      price: true,
      inventory: true,
    },
  });

  const categories = await prisma.category.findMany();

  return (
    <main className="bg-[#f7f3ec] min-h-screen">

      {/* HERO */}
      <section className="relative w-full h-[70vh] flex items-center justify-center text-center mb-20">
        <img
          src="/hero-ceramic.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative z-10 px-4">
          <h1 className="text-5xl font-bold text-[#3f4f2f] mb-6 leading-tight">
            اصالت خاک در دستان شما
          </h1>

          <p className="text-lg text-[#3f4f2f] mb-8 max-w-xl mx-auto leading-relaxed">
            ظروف دست‌ساز سرامیکی با الهام از هنر اصیل بجنورد
          </p>

          <a
            href="/products"
            className="bg-[#3f4f2f] text-[#f7f3ec] px-10 py-4 rounded-xl text-lg hover:bg-[#2f3b23] transition"
          >
            مشاهده کالکشن جدید
          </a>
        </div>
      </section>

      {/* TRUST SIGNALS */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { title: "ارسال امن", icon: "📦" },
            { title: "پرداخت امن", icon: "💳" },
            { title: "ضمانت بازگشت", icon: "🔄" },
            { title: "هنر دست اصیل", icon: "🎨" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl border border-[#e3ddd2] shadow-sm hover:shadow-md transition"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <p className="font-bold text-[#3f4f2f]">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* دسته‌بندی‌ها */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <h2 className="text-3xl font-bold text-[#3f4f2f] mb-10">
          دسته‌بندی‌ها
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group relative overflow-hidden rounded-2xl shadow-sm border border-[#e3ddd2] bg-white"
            >
              <img
                src="/category-placeholder.jpg"
                className="w-full h-40 object-cover group-hover:scale-110 transition"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <p className="text-white text-lg font-bold">{cat.name}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* محصولات ویژه */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <h2 className="text-3xl font-bold text-[#3f4f2f] mb-10">
          جدیدترین محصولات
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((p) => (
            <a
              key={p.id}
              href={`/products/${p.id}`}
              className="bg-white border border-[#e3ddd2] rounded-2xl p-5 shadow-sm hover:shadow-md transition group"
            >
              <div className="relative">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-56 object-cover rounded-xl group-hover:opacity-80 transition"
                />

                {p.inventory === 0 && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-lg text-sm">
                    ناموجود
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-[#3f4f2f] mt-4">
                {p.name}
              </h3>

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

      {/* داستان ما */}
      <section className="bg-[#3f4f2f] text-[#f7f3ec]
 py-20 px-6 text-center mb-0">
        <h2 className="text-3xl font-bold mb-6">داستان ما</h2>
        <p className="max-w-3xl mx-auto leading-8 opacity-90">
          هر ظرف سرامیکی که در «بجنورد سرام» می‌بینید، حاصل ساعت‌ها ورز دادن
          خاک، شکل دادن با دست، و پختن در کوره‌های سنتی است. ما باور داریم
          که هر محصول باید روح داشته باشد؛ روحی که از دل هنرمندان بجنورد
          سرچشمه می‌گیرد.
        </p>
      </section>

      {/* فوتر */}
      <footer className="bg-[#2f3b23] text-[#f7f3ec]
           py-10 px-6 text-center">
        <p className="opacity-80">© بجنورد سرام</p>
 <div className="mt-4 flex justify-center gap-10 opacity-90"> 
  <a href="#" className="text-[#f7f3ec] hover:text-white visited:text-[#f7f3ec] active:text-[#f7f3ec] focus:text-[#f7f3ec] no-underline" > تماس با ما </a> 
  <a href="#" className="text-[#f7f3ec] hover:text-white visited:text-[#f7f3ec] active:text-[#f7f3ec] focus:text-[#f7f3ec] no-underline" > پیگیری سفارش </a>
   <a href="#" className="text-[#f7f3ec] hover:text-white visited:text-[#f7f3ec] active:text-[#f7f3ec] focus:text-[#f7f3ec] no-underline" > اینستاگرام </a> 
 </div>
      </footer>

    </main>
  );
}
