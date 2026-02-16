import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Roles
  const adminRole = await prisma.role.upsert({
    where: { name: "admin" },
    update: {},
    create: { name: "admin" },
  });

  const customerRole = await prisma.role.upsert({
    where: { name: "customer" },
    update: {},
    create: { name: "customer" },
  });

  console.log("Roles created.");

  // Users
  const hashedPassword = await bcrypt.hash("123456", 10);

  await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      email: "admin@ceramic.com",
      phoneNumber: "09120000000",
      password: hashedPassword,
      roleId: adminRole.id,
    },
  });

  await prisma.user.upsert({
    where: { username: "customer" },
    update: {},
    create: {
      username: "customer",
      email: "customer@ceramic.com",
      phoneNumber: "09121111111",
      password: hashedPassword,
      roleId: customerRole.id,
    },
  });

  console.log("Users created.");

  // Categories (with imageUrl)
  const categories = [
    { name: "دکوری", imageUrl: "/categories/decor.jfif" },
    { name: "ظروف آشپزخانه", imageUrl: "/categories/kitchen.jfif" },
    { name: "گلدان", imageUrl: "/categories/pot.jfif" },
    { name: "ابزار کار", imageUrl: null },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { name: cat.name },
      update: { imageUrl: cat.imageUrl },
      create: {
        name: cat.name,
        imageUrl: cat.imageUrl,
      },
    });
  }

  console.log("Categories created.");

  // Fetch categories
  const decor = await prisma.category.findUnique({ where: { name: "دکوری" } });
  const kitchen = await prisma.category.findUnique({ where: { name: "ظروف آشپزخانه" } });
  const pot = await prisma.category.findUnique({ where: { name: "گلدان" } });


  const products = [
    {
      name: "گلدان سرامیکی ۱",
      description: "گلدان دست‌ساز با لعاب براق.",
      imageUrl: "/products/vase1.jfif",
      inventory: 10,
      categoryId: pot!.id,
      price: 350000,
      images: [
        "/products/vase1.jfif",
        "/products/vase2.jfif",
      ],
    },
    {
      name: "بشقاب سرامیکی",
      description: "بشقاب لعاب‌دار مناسب سرو غذا.",
      imageUrl: "/products/plate1.jfif",
      inventory: 20,
      categoryId: kitchen!.id,
      price: 180000,
      images: [
        "/products/plate1.jfif",
      ],
    },
    {
      name: "کاسه سرامیکی",
      description: "کاسه مناسب سرو سوپ و سالاد.",
      imageUrl: "/products/bowl1.jfif",
      inventory: 15,
      categoryId: kitchen!.id,
      price: 150000,
      images: [
        "/products/bowl1.jfif",
      ],
    },
  ];

  for (const p of products) {
    const product = await prisma.product.create({
      data: {
        name: p.name,
        description: p.description,
        imageUrl: p.imageUrl,
        inventory: p.inventory,
        categoryId: p.categoryId,
        price: {
          create: [{ amount: p.price }],
        },
      },
    });

    await prisma.productImage.createMany({
      data: p.images.map((url, index) => ({
        productId: product.id,
        url,
        alt: p.name,
        sortOrder: index + 1,
      })),
    });
  }

  console.log("Products created.");
  console.log("Seed completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
