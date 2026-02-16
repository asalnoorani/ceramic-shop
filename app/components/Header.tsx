"use client";

import { useCart } from "@/app/context/CartContext";

export default function Header() {
  const { cart } = useCart();

  return (
    <header className="w-full bg-white border-b border-[#e3ddd2]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-xl font-bold text-[#3f4f2f]">
          بجنورد سرام
        </a>

        <nav className="flex items-center gap-6">
          <a href="/products" className="text-sm text-[#3f4f2f]">
            محصولات
          </a>

          <a href="/cart" className="relative text-sm text-[#3f4f2f]">
            🛒
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </a>
        </nav>
      </div>
    </header>
  );
}
