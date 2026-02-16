export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-4">
        <h2 className="text-xl font-bold mb-4">پنل مدیریت</h2>

        <nav className="space-y-2">
          <a href="/admin/products" className="block hover:text-gray-300">مدیریت محصولات</a>
          <a href="/admin/orders" className="block hover:text-gray-300">مدیریت سفارش‌ها</a>
          <a href="/admin/categories" className="block hover:text-gray-300">دسته‌بندی‌ها</a>
        </nav>
      </aside>

      <main className="flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}
