export default function ContactPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-[#3f4f2f] mb-8">
        تماس با ما
      </h1>

      <p className="text-gray-700 leading-8 text-lg mb-6">
        برای ارتباط با ما از فرم زیر استفاده کنید.
      </p>

      <form className="bg-white border border-[#e8e4dd] rounded-2xl p-6 space-y-5 shadow-sm">
        <input className="w-full border border-[#ddd] rounded-lg px-3 py-2" placeholder="نام" />
        <input className="w-full border border-[#ddd] rounded-lg px-3 py-2" placeholder="ایمیل" />
        <textarea className="w-full border border-[#ddd] rounded-lg px-3 py-2 h-32" placeholder="پیام"></textarea>

        <button className="bg-[#3f4f2f] text-white py-3 px-8 rounded-xl hover:bg-[#2f3b23] transition">
          ارسال پیام
        </button>
      </form>
    </main>
  );
}
