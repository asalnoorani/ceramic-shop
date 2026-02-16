"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      return;
    }

    if (data.role === "admin") router.push("/admin/products");
    else router.push("/");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f7f3ec]">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-bold text-[#3f4f2f] mb-2">ورود</h1>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div>
          <label className="block text-sm mb-1">یوزرنیم</label>
          <input
            type="text"
            className="w-full border border-[#d6d1c7] rounded-md px-3 py-2 text-sm"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm mb-1">رمز عبور</label>
          <input
            type="password"
            className="w-full border border-[#d6d1c7] rounded-md px-3 py-2 text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#3f4f2f] text-[#f7f3ec] py-2 rounded-md text-sm font-semibold hover:bg-[#2f3b23] transition"
        >
          ورود
        </button>

        {/* بخش ثبت‌نام */}
        <p className="text-center text-sm text-[#3f4f2f] mt-4">
          حساب کاربری ندارید؟{" "}
          <Link href="/register" className="text-[#2f3b23] font-semibold hover:underline">
            ثبت‌نام کنید
          </Link>
        </p>
      </form>
    </main>
  );
}
