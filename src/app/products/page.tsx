
import connectDB from "@/lib/mongodb";
import Product from "@/lib/model";
import ProductSearch, { type ProductItem } from "@/components/ProductSearch";

type Props = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = params.category || "all";

  let products: ProductItem[];

  try {
    await connectDB();

    const databaseProducts = await Product.find().lean();
    products = databaseProducts.map((product) => ({
      id: product._id.toString(),
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      image: product.image || "",
      stock: product.stock,
    }));
  } catch (error) {
    console.error("Failed to load products:", error);

    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-bold text-slate-900">Our Products</h1>
            <p className="mt-4 rounded-lg bg-red-50 p-4 text-red-700">
              Products could not be loaded. Please try again later.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
            The ShopSphere collection
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Find your next favorite
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Browse the collection, search by name, or narrow things down by category.
          </p>
        </div>
        <ProductSearch
          key={category}
          products={products}
          initialCategory={category}
        />
      </div>
    </main>
  );
}
