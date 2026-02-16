import { prisma } from "@/lib/prisma";
import AddToCartButton from "@/app/components/AddToCartButton";

export default async function ProductDetails({ params }: { params: { id: string } }) {
  const id = Number(params.id);

  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      price: { orderBy: { id: "desc" }, take: 1 },
      discount: true,
      category: true,
      reviews: true,
    },
  });

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        محصول یافت نشد
      </div>
    );
  }

  const currentPrice = product.price[0]?.amount ?? 0;
  const activeDiscount = product.discount.find((d) => d.isActive);
  const finalPrice = activeDiscount
    ? currentPrice - activeDiscount.discountAmount
    : currentPrice;

  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((a, b) => a + b.rating, 0) / product.reviews.length
      : 0;

  return (
    <main className="bg-[#f7f3ec] min-h-screen px-6 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

        <div>
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-[480px] object-cover rounded-2xl shadow-md"
          />
        </div>

        <div className="flex flex-col gap-6">
          <h1 className="text-3xl font-bold text-[#3f4f2f]">{product.name}</h1>

          <p className="text-sm text-gray-600 leading-relaxed">
            {product.description}
          </p>

          <p className="text-sm text-gray-700">
            دسته‌بندی:{" "}
            <span className="font-semibold text-[#3f4f2f]">
              {product.category?.name}
            </span>
          </p>

          {avgRating > 0 && (
            <p className="text-sm text-yellow-600">
              ⭐ {avgRating.toFixed(1)} / 5
            </p>
          )}

          <div className="flex flex-col gap-1">
            {activeDiscount ? (
              <>
                <p className="text-2xl font-bold text-red-600">
                  {finalPrice.toLocaleString()} تومان
                </p>
                <p className="text-sm text-gray-500 line-through">
                  {currentPrice.toLocaleString()} تومان
                </p>
              </>
            ) : (
              <p className="text-2xl font-bold text-[#3f4f2f]">
                {currentPrice.toLocaleString()} تومان
              </p>
            )}
          </div>

          <p
            className={`text-sm font-semibold ${
              product.inventory > 0 ? "text-green-700" : "text-red-700"
            }`}
          >
            {product.inventory > 0
              ? `${product.inventory} عدد موجود`
              : "ناموجود"}
          </p>

          <div className="mt-4">
            <AddToCartButton
              product={{
                id: product.id,
                name: product.name,
                price: finalPrice,
                imageUrl: product.imageUrl,
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
