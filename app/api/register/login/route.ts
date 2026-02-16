import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { username, password } = await req.json();

  const user = await prisma.user.findUnique({
    where: { username },
    include: { role: true },
  });

  if (!user) {
    return NextResponse.json({ error: "کاربر یافت نشد" }, { status: 401 });
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return NextResponse.json({ error: "رمز عبور اشتباه است" }, { status: 401 });
  }

  
  const cookieStore = await cookies();
  cookieStore.set("user_role", user.role.name, {
    httpOnly: true,
    path: "/",
  });

  return NextResponse.json({
    message: "ورود موفق",
    role: user.role.name,
  });
}
