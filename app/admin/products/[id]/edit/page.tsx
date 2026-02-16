"use client";

type EditPageProps = {
  params: {
    id: string;
  };
};

export default function EditProductPage({ params }: EditPageProps) {
  const productId = Number(params.id);

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-6">ویرایش محصول #{productId}</h1>

      {/* ا فرم ویرایش محصول میاد */}
      <p className="text-gray-600">اینجا فرم ویرایش محصول قرار می‌گیرد.</p>
    </main>
  );
}
