import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { username, email, phoneNumber, password } = await req.json();

  // چک یوزرنیم تکراری
  const existingUser = await prisma.user.findUnique({
    where: { username },
  });

  if (existingUser) {
    return NextResponse.json(
      { error: "اینیوزرنیم قبلاً ثبت شده است" },
      { status: 400 }
    );
  }

  // هش کردن رمز
  const hashedPassword = await bcrypt.hash(password, 10);

  // نقش customer
  const customerRole = await prisma.role.findFirst({
    where: { name: "customer" },
  });

  if (!customerRole) {
    return NextResponse.json(
      { error: "نقش customer در دیتابیس پیدا نشد" },
      { status: 500 }
    );
  }

  // ساخت کاربر جدید
  await prisma.user.create({
    data: {
      username,
      email,
      phoneNumber,
      password: hashedPassword,
      roleId: customerRole.id,
    },
  });

  return NextResponse.json({ message: "ثبت‌نام با موفقیت انجام شد" });
}
 