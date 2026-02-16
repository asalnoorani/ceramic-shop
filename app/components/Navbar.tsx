"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [role, setRole] = useState<"admin" | "customer" | null>(null);

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((c) => c.startsWith("user_role="));

    if (cookie) {
      const value = cookie.split("=")[1];
      if (value === "admin" || value === "customer") {
        setRole(value);
      }
    }
  }, []);

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    setRole(null);
    window.location.href = "/";
  }

  return (
    <nav className="w-full bg-[#fdfbf7] border-b border-[#e8e4dd]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <h1 className="text-2xl font-bold text-[#3f4f2f]"> بجنورد سرام</h1>
<h2> <img src="public\logo\main-logo.png.jpg" alt="Logo" /></h2>
        <div className="flex items-center gap-8 text-[#3f4f2f] font-medium">
          <Link href="/">خانه</Link>
          <Link href="/products">محصولات</Link>

          {role === "admin" && (
            <Link href="/admin/products">مدیریت</Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart"className="bg-[#3f4f2f] text-[#f7f3ec] px-10 py-4 rounded-xl text-lg hover:bg-[#2f3b23] transition">
            سبد خرید
          </Link>

          {role ? (
            <button onClick={logout} className="text-red-600">خروج</button>
          ) : (
            <Link href="/login" className="bg-[#3f4f2f] gap-6 text-[#f7f3ec] px-10 py-4 rounded-xl text-lg hover:bg-[#2f3b23] transition">ورود</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
