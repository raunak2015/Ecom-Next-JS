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
      <main className="mx-auto max-w-[1200px] px-4 py-10">
        <p className="rounded-[16px] bg-[#F0F0F0] p-5 text-[#666666]">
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
      <main className="mx-auto max-w-[1200px] px-4 py-10">
        <p className="rounded-[16px] bg-[#F0F0F0] p-5 text-[#E83F01]">
          Product could not be loaded. Please try again later.
        </p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="mx-auto max-w-[1200px] px-4 py-10">
        <p className="rounded-[16px] bg-[#F0F0F0] p-5 text-[#666666]">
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
    <main className="mx-auto max-w-[1200px] px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#212121]">
          Our Products
        </h1>
        <p className="mt-2 text-[16px] text-[#666666]">
          Explore our latest collection.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] md:grid-cols-2">
        <div className="relative flex h-96 items-center justify-center overflow-hidden rounded-[16px] bg-[#F0F0F0]">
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
          <p className="mb-2 inline-block rounded-[12px] bg-[#F0F0F0] px-3 py-1 text-[12px] font-semibold text-[#2874F0]">
            {product.category}
          </p>

          <h2 className="text-3xl font-bold text-[#212121]">
            {product.name}
          </h2>

          <p className="mt-3 text-[16px] leading-[1.5] text-[#666666]">
            {product.description}
          </p>

          <div className="mt-5">
            <span className="text-3xl font-bold text-[#212121]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>

          <p className={`mt-3 text-[12px] font-semibold ${product.stock > 0 ? "text-[#2874F0]" : "text-[#E83F01]"}`}>
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>

          <div className="mt-6">
            <h3 className="mb-3 font-semibold text-[#212121]">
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

          <p className="mt-4 text-[12px] text-[#666666]">
            Free delivery on eligible orders.
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-[16px] bg-[#F0F0F0] p-5 text-[14px] text-[#333333]">
        <h3 className="mb-2 font-semibold text-[#212121]">Search Parameters</h3>
        <p>Search: {search}</p>
        <p>Page: {page}</p>
        <p>Sort: {sort}</p>
      </div>

      <section className="mt-8 rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
        <h3 className="text-2xl font-bold text-[#212121]">Customer Reviews</h3>
        <p className="mt-2 text-[16px] text-[#666666]">
          {reviews.length > 0
            ? `Average rating: ${averageRating.toFixed(1)} out of 5 (${reviews.length} reviews)`
            : "No reviews yet."}
        </p>

        <div className="mt-5 space-y-4">
          {reviews.map((review, index) => (
            <article key={`${review.createdAt.toISOString()}-${index}`} className="border-t border-[#F5F5F5] pt-4">
              <p className="font-semibold text-[#212121]">{review.rating} / 5</p>
              <p className="mt-1 whitespace-pre-wrap text-[#333333]">{review.text}</p>
              <p className="mt-2 text-[12px] text-[#666666]">
                {review.createdAt.toLocaleDateString()}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 border-t border-[#F5F5F5] pt-5">
          {canReview ? (
            <>
              <h4 className="text-lg font-semibold text-[#212121]">Write a review</h4>
              <ReviewForm productId={product._id.toString()} />
            </>
          ) : session?.user?.id ? (
            <p className="text-[#666666]">
              A review is available after this product is delivered to you.
            </p>
          ) : (
            <p className="text-[#666666]">
              <Link href="/login" className="font-semibold text-[#2874F0] hover:text-[#012FE2]">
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
