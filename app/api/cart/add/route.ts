import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const USER_ID = 1;

export async function POST(req: Request) {
  const { productId, quantity } = await req.json();

  let cart = await prisma.cart.findFirst({
    where: { userId: USER_ID, status: "Active" },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId: USER_ID, status: "Active" },
    });
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { price: true },
  });

  const unitPrice = product?.price[0]?.amount ?? 0;

  const item = await prisma.cartItem.create({
    data: {
      cartId: cart.id,
      productId,
      quantity,
      unitPriceSnapshot: unitPrice,
      discountSnapshot: 0,
    },
  });

  return NextResponse.json(item);
}
