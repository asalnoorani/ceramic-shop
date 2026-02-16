import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request, { params }: any) {
  const product = await prisma.product.findUnique({
    where: { id: Number(params.id) },
    include: {
      price: true,
      discount: true,
      ProductImage: true,
      category: true,
      subCategory: true,
    },
  });

  return NextResponse.json(product);
}
export async function PUT(req: Request, { params }: any) {
  const data = await req.json();

  const product = await prisma.product.update({
    where: { id: Number(params.id) },
    data: {
      name: data.name,
      description: data.description,
      imageUrl: data.imageUrl,
      inventory: data.inventory,
      categoryId: data.categoryId,
      subCategoryId: data.subCategoryId || null,
    },
  });

  return NextResponse.json(product);
}
export async function DELETE(req: Request, { params }: any) {
  const id = Number(params.id);

  await prisma.price.deleteMany({ where: { productId: id } });
  await prisma.discount.deleteMany({ where: { productId: id } });
  await prisma.productImage.deleteMany({ where: { productId: id } });
  await prisma.cartItem.deleteMany({ where: { productId: id } });
  await prisma.orderItem.deleteMany({ where: { productId: id } });

  await prisma.product.delete({ where: { id } });

  return NextResponse.json({ message: "Product deleted" });
}
