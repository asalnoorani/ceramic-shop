import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, description, price, imageUrl } = body;

    if (!name || !description || !price || !imageUrl) {
      return NextResponse.json(
        { error: "تمام فیلدها الزامی هستند" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        imageUrl,
        inventory: 10, 
        categoryId: 1, 
      },
    });

    return NextResponse.json({ message: "محصول ایجاد شد", product });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "خطا در ایجاد محصول" },
      { status: 500 }
    );
  }
}
