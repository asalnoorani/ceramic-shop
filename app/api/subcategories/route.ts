import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const data = await req.json();

  const sub = await prisma.subCategory.create({
    data: {
      name: data.name,
      categoryId: data.categoryId,
    },
  });

  return NextResponse.json(sub);
}
