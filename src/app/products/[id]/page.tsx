import AddToCart from "@/components/Cart";
import Size from "@/components/ProductVariant";
import ReviewForm from "@/components/ReviewForm";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Product from "@/lib/model";
import Order from "@/lib/order";
import Review from "@/lib/review";
import mongoose from "mongoose";
import Image from "next/image";
import Link from "next/link";

type ProductReview = {
  rating: number;
  text: string;
  createdAt: Date;
};

type Props = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
  }>;
};

export default async function ProductDetailsPage({ params, searchParams }: Props) {
  const { id } = await params;
  const searchParamsValues = await searchParams;

  const search = searchParamsValues.search || "No search";
  const page = searchParamsValues.page || "1";
  const sort = searchParamsValues.sort || "default";
  const variants = ["Small", "Medium", "Large", "XL"];
  const session = await auth();
  let reviews: ProductReview[] = [];
  let canReview = false;

  if (!mongoose.isValidObjectId(id)) {
    return (
      <main className="max-w-6xl mx-auto px-6 py-10">
        <p className="rounded-lg bg-gray-50 p-5 text-gray-600">
          Product not found.
        </p>
      </main>
    );
  }

  let product;

  try {
    await connectDB();
    const [foundProduct, savedReviews, eligibleOrder] = await Promise.all([
      Product.findById(id).lean(),
      Review.find({ product: id })
        .sort({ createdAt: -1 })
        .select("rating text createdAt")
        .lean(),
      session?.user?.id
        ? Order.exists({
            user: session.user.id,
            status: "Delivered",
            "items.product": id,
          })
        : Promise.resolve(null),
    ]);
    product = foundProduct;
    reviews = savedReviews.map((review: ProductReview) => ({
      rating: review.rating,
      text: review.text,
      createdAt: review.createdAt,
    }));
    canReview = Boolean(eligibleOrder);
  } catch (error) {
    console.error("Failed to load product:", error);

    return (
      <main className="max-w-6xl mx-auto px-6 py-10">
        <p className="rounded-lg bg-gray-50 p-5 text-red-600">
          Product could not be loaded. Please try again later.
        </p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="max-w-6xl mx-auto px-6 py-10">
        <p className="rounded-lg bg-gray-50 p-5 text-gray-600">
          Product not found.
        </p>
      </main>
    );
  }

  const averageRating =
    reviews.length === 0
      ? 0
      : reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length;

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Our Products
        </h1>
        <p className="text-gray-500 mt-2">
          Explore our latest collection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="relative bg-gray-100 rounded-xl h-96 overflow-hidden flex items-center justify-center">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <span className="text-7xl">🛍️</span>
          )}
        </div>

        <div>
          <p className="text-sm text-blue-600 font-semibold mb-2">
            {product.category}
          </p>

          <h2 className="text-3xl font-bold text-gray-900">
            {product.name}
          </h2>

          <p className="text-gray-500 mt-3 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-5">
            <span className="text-3xl font-bold text-gray-900">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>

          <p className="text-green-600 text-sm font-medium mt-3">
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>

          <div className="mt-7">
            <h3 className="font-semibold text-gray-900 mb-3">
              Select Size
            </h3>
            <Size variants={variants} />
          </div>

          <AddToCart
            productId={product._id.toString()}
            productName={product.name}
            price={product.price}
            image={product.image || ""}
            stock={product.stock}
          />

          <p className="text-sm text-gray-400 mt-4">
            Free delivery on eligible orders.
          </p>
        </div>
      </div>

      <div className="mt-12 p-5 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-3">Search Parameters</h3>
        <p>Search: {search}</p>
        <p>Page: {page}</p>
        <p>Sort: {sort}</p>
      </div>

      <section className="mt-12 rounded-xl border bg-white p-5">
        <h3 className="text-2xl font-bold text-gray-900">Customer Reviews</h3>
        <p className="mt-2 text-gray-600">
          {reviews.length > 0
            ? `Average rating: ${averageRating.toFixed(1)} out of 5 (${reviews.length} reviews)`
            : "No reviews yet."}
        </p>

        <div className="mt-5 space-y-4">
          {reviews.map((review, index) => (
            <article key={`${review.createdAt.toISOString()}-${index}`} className="border-t pt-4">
              <p className="font-semibold text-gray-900">{review.rating} / 5</p>
              <p className="mt-1 whitespace-pre-wrap text-gray-700">{review.text}</p>
              <p className="mt-2 text-sm text-gray-500">
                {review.createdAt.toLocaleDateString()}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 border-t pt-5">
          {canReview ? (
            <>
              <h4 className="text-lg font-semibold text-gray-900">Write a review</h4>
              <ReviewForm productId={product._id.toString()} />
            </>
          ) : session?.user?.id ? (
            <p className="text-gray-600">
              A review is available after this product is delivered to you.
            </p>
          ) : (
            <p className="text-gray-600">
              <Link href="/login" className="font-semibold text-blue-600 hover:underline">
                Sign in
              </Link>{" "}
              after your purchase to write a review.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
