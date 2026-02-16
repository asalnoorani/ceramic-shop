import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request, { params }: any) {
  const category = await prisma.category.findUnique({
    where: { id: Number(params.id) },
    include: {
      subcategories: true,
      products: true,
    },
  });

  return NextResponse.json(category);
}
export async function PUT(req: Request, { params }: any) {
  const data = await req.json();

  const category = await prisma.category.update({
    where: { id: Number(params.id) },
    data: {
      name: data.name,
    },
  });

  return NextResponse.json(category);
}
export async function DELETE(req: Request, { params }: any) {
  const id = Number(params.id);

  await prisma.subCategory.deleteMany({ where: { categoryId: id } });
  await prisma.product.deleteMany({ where: { categoryId: id } });

  await prisma.category.delete({
    where: { id },
  });

  return NextResponse.json({ success: true });
}
