import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const image = await prisma.productImage.create({
    data: {
      productId: body.productId,
      url: body.url,
      alt: body.alt,
      sortOrder: body.sortOrder,
    },
  });

  return NextResponse.json(image);
}
