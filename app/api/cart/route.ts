import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const USER_ID = 1;

export async function GET() {
  const cart = await prisma.cart.findFirst({
    where: { userId: USER_ID, status: "Active" },
    include: {
      items: {
        include: {
          product: {
            include: { price: true, ProductImage: true },
          },
        },
      },
    },
  });

  return NextResponse.json(cart);
}
