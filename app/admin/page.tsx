export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-[#f7f3ec]">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#3f4f2f] mb-10">
          پنل مدیریت
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <a
            href="/admin/products"
            className="bg-white border border-[#e3ddd2] p-8 rounded-2xl shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-2xl font-bold text-[#3f4f2f] mb-3">
              مدیریت محصولات
            </h2>
            <p className="text-gray-600">
              افزودن، ویرایش و حذف محصولات فروشگاه
            </p>
          </a>

          <a
            href="/admin/categories"
            className="bg-white border border-[#e3ddd2] p-8 rounded-2xl shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-2xl font-bold text-[#3f4f2f] mb-3">
              مدیریت دسته‌بندی‌ها
            </h2>
            <p className="text-gray-600">
              افزودن و مدیریت دسته‌بندی‌های محصولات
            </p>
          </a>

          <a
            href="/admin/orders"
            className="bg-white border border-[#e3ddd2] p-8 rounded-2xl shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-2xl font-bold text-[#3f4f2f] mb-3">
              مدیریت سفارش‌ها
            </h2>
            <p className="text-gray-600">
              مشاهده و بررسی سفارش‌های ثبت‌شده
            </p>
          </a>

        </div>
      </section>
    </main>
  );
}
