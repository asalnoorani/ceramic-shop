import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request, { params }: any) {
  const sub = await prisma.subCategory.findUnique({
    where: { id: Number(params.id) },
    include: {
      category: true,
      products: true,
    },
  });

  return NextResponse.json(sub);
}

export async function PUT(req: Request, { params }: any) {
  const data = await req.json();

  const sub = await prisma.subCategory.update({
    where: { id: Number(params.id) },
    data: {
      name: data.name,
      categoryId: data.categoryId,
    },
  });

  return NextResponse.json(sub);
}

export async function DELETE(req: Request, { params }: any) {
  const id = Number(params.id);


  await prisma.product.updateMany({
    where: { subCategoryId: id },
    data: { subCategoryId: null },
  });

  // حذف زیر دسته‌بندی
  await prisma.subCategory.delete({
    where: { id },
  });

  return NextResponse.json({ success: true });
}
