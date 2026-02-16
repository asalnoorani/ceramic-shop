import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      userId,         
      name,
      phone,
      address,
      note,
      items,           
    } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "سبد خرید خالی است" },
        { status: 400 }
      );
    }

    const totalAmount = items.reduce(
      (sum: number, item: any) => sum + item.price * item.qty,
      0
    );

    const discountTotal = items.reduce(
      (sum: number, item: any) => sum + (item.discount || 0) * item.qty,
      0
    );

    const finalAmount = totalAmount - discountTotal;

    const order = await prisma.order.create({
      data: {
        userId, // فعلاً 1
        orderDate: new Date(),
        status: "Pending",
        totalAmount,
        discountTotal,
        finalAmount,
        orderItems: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.qty,
            unitPrice: item.price,
            discount: item.discount || 0,
          })),
        },
      },
      include: {
        orderItems: true,
      },
    });

    return NextResponse.json({ success: true, orderId: order.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "خطا در ثبت سفارش" },
      { status: 500 }
    );
  }
}
