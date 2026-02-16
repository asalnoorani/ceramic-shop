import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// گرفتن اطلاعات محصول برای صفحه ویرایش
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = Number(params.id);

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return NextResponse.json(
        { error: "محصول یافت نشد" },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("GET product error:", error);
    return NextResponse.json(
      { error: "خطا در دریافت محصول" },
      { status: 500 }
    );
  }
}

// ویرایش محصول
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = Number(params.id);
    const body = await req.json();

    const { name, description, price, imageUrl } = body;

    if (!name || !description || !price || !imageUrl) {
      return NextResponse.json(
        { error: "تمام فیلدها الزامی هستند" },
        { status: 400 }
      );
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price,
        imageUrl,
      },
    });

    return NextResponse.json({
      message: "محصول با موفقیت ویرایش شد",
      product: updated,
    });
  } catch (error) {
    console.error("PUT product error:", error);
    return NextResponse.json(
      { error: "خطا در ویرایش محصول" },
      { status: 500 }
    );
  }
}
