import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const products = await prisma.product.findMany({
    include: {
      price: true,
      discount: true,
      ProductImage: true,
      category: true,
      subCategory: true,
    },
  });

  return NextResponse.json(products);
}
export async function POST(req: Request) {
  const data = await req.json();

  const product = await prisma.product.create({
    data: {
      name: data.name,
      description: data.description,
      imageUrl: data.imageUrl,
      inventory: data.inventory,
      categoryId: data.categoryId,
      subCategoryId: data.subCategoryId || null,
      price: {
        create: [{ amount: data.price }],
      },
    },
  });

  return NextResponse.json(product);
}
