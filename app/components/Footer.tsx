export default function Footer() {
  return (
    <footer className="bg-[#f3efe7] text-[#3f4f2f] py-12 mt-16 border-t border-[#e8e4dd]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 px-6">
        <div>
          <h3 className="font-bold text-lg mb-3">قانونی</h3>
          <p className="text-gray-600">قوانین و مقررات</p>
          <p className="text-gray-600 mt-2">حریم خصوصی</p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-3">لینک‌های سریع</h3>
          <p className="text-gray-600">پیگیری سفارش</p>
          <p className="text-gray-600 mt-2">سوالات متداول</p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-3">درباره ما</h3>
          <p className="text-gray-600 leading-7">
            ظروف سرامیکی دست‌ساز با الهام از طبیعت، برای خانه‌هایی با روح آرام و مینیمال.
          </p>
        </div>
      </div>
    </footer>
  );
}
