"use client";

import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQty } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-[#3f4f2f] mb-10">سبد خرید</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600 text-lg">سبد خرید شما خالی است.</p>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-[#e3ddd2]"
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h2 className="font-bold text-lg text-[#3f4f2f]">
                  {item.name}
                </h2>

                <p className="text-sm text-gray-600">
                  قیمت: {item.price.toLocaleString()} تومان
                </p>

                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    disabled={item.qty === 1}
                    className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                  >
                    -
                  </button>

                  <span className="font-semibold">{item.qty}</span>

                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm font-semibold text-[#3f4f2f] mb-2">
                  مجموع: {(item.price * item.qty).toLocaleString()} تومان
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 text-sm font-semibold"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}

          <div className="text-xl font-bold text-[#3f4f2f] mt-6">
            مجموع کل: {total.toLocaleString()} تومان
          </div>
        </div>
      )}
    </main>
  );
}
