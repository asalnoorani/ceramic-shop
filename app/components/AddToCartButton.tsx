"use client";

import { useCart } from "@/app/context/CartContext";

type AddToCartButtonProps = {
  product: {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
  };
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="px-6 py-3 rounded-xl bg-[#3f4f2f] text-white font-semibold text-sm hover:bg-[#2f3b23] transition"
    >
      افزودن به سبد خرید
    </button>
  );
}
