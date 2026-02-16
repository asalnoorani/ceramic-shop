"use client";

import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function CheckoutPage() {
  const { cart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  const [loading, setLoading] = useState(false);

  const totalAmount = cart.reduce(
    (sum, p) => sum + p.price * p.qty,
    0
  );

  // فعلاً تخفیف رو صفر می‌گیریم؛ بعداً  کوپن/تخفیف واقعی اضافه کنیم
  const discountTotal = 0;
  const finalAmount = totalAmount - discountTotal;

  async function submitOrder() {
    if (!form.name || !form.phone || !form.address) {
      alert("لطفاً نام، شماره تماس و آدرس را وارد کنید");
      return;
    }

    if (cart.length === 0) {
      alert("سبد خرید خالی است");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          userId: 1, 
          ...form,
          items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            qty: item.qty,
            discount: 0, // فعلاً
          })),
        }),
      });

      if (res.ok) {
        alert("سفارش با موفقیت ثبت شد");
        localStorage.removeItem("cart");
        window.location.href = "/";
      } else {
        alert("خطا در ثبت سفارش");
      }
    } catch (e) {
      console.error(e);
      alert("خطای غیرمنتظره در ثبت سفارش");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-[#3f4f2f] mb-10">تکمیل سفارش</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* فرم اطلاعات */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e3ddd2]">
          <h2 className="text-xl font-bold text-[#3f4f2f] mb-6">اطلاعات مشتری</h2>

          <div className="space-y-4 text-sm">
            <input
              type="text"
              placeholder="نام و نام خانوادگی"
              className="w-full border rounded-md px-3 py-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="text"
              placeholder="شماره تماس"
              className="w-full border rounded-md px-3 py-2"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <textarea
              placeholder="آدرس کامل"
              className="w-full border rounded-md px-3 py-2 h-24"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />

            <textarea
              placeholder="توضیحات سفارش (اختیاری)"
              className="w-full border rounded-md px-3 py-2 h-20"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />
          </div>
        </div>

        {/* خلاصه سفارش */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e3ddd2]">
          <h2 className="text-xl font-bold text-[#3f4f2f] mb-6">خلاصه سفارش</h2>

          {cart.length === 0 ? (
            <p className="text-sm text-gray-600">سبد خرید شما خالی است.</p>
          ) : (
            <>
              <div className="space-y-4 text-sm">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-3"
                  >
                    <div>
                      <p className="font-semibold text-[#3f4f2f]">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-600">
                        {item.price.toLocaleString()} × {item.qty}
                      </p>
                    </div>

                    <p className="font-bold text-[#3f4f2f]">
                      {(item.price * item.qty).toLocaleString()} تومان
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-1 text-sm">
                <p>جمع کل: {totalAmount.toLocaleString()} تومان</p>
                <p>تخفیف: {discountTotal.toLocaleString()} تومان</p>
                <p className="font-bold text-lg text-[#3f4f2f]">
                  مبلغ نهایی: {finalAmount.toLocaleString()} تومان
                </p>
              </div>

              <button
                onClick={submitOrder}
                disabled={loading}
                className="w-full mt-6 bg-[#3f4f2f] text-white py-3 rounded-xl font-semibold hover:bg-[#2f3b23] transition disabled:opacity-60"
              >
                {loading ? "در حال ثبت سفارش..." : "ثبت سفارش"}
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
