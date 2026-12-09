
import connectDB from "@/lib/mongodb";
import Product from "@/lib/model";
import ProductSearch, { type ProductItem } from "@/components/ProductSearch";

type Props = {
  searchParams: Promise<{
    category?: string;
    search?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = params.category || "all";
  const initialSearch = params.search || "";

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
      <div className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
        <h1 className="text-3xl font-bold text-[#212121]">Our Products</h1>
        <p className="mt-4 rounded-[12px] bg-[#F0F0F0] p-4 text-[#E83F01]">
          Products could not be loaded. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <p className="text-[12px] font-semibold uppercase tracking-widest text-[#2874F0]">
          The ShopSphere collection
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#212121] sm:text-3xl">
          Find your next favorite
        </h2>
        <p className="mt-2 max-w-2xl text-[16px] text-[#666666]">
          Browse the collection, search by name, or narrow things down by category.
        </p>
      </div>
      <ProductSearch
        key={`${category}-${initialSearch}`}
        products={products}
        initialCategory={category}
        initialSearch={initialSearch}
      />
    </div>
  );
}
