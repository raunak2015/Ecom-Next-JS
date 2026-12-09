import { auth } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Order from "@/lib/order";
import Product from "@/lib/model";
import Review from "@/lib/review";
import { reviewSchema } from "@/lib/validation/review";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!mongoose.isValidObjectId(id)) {
    return Response.json({ message: "Invalid product ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const reviews = await Review.find({ product: id })
      .populate("user", "name")
      .sort({ createdAt: -1 })
      .lean();

    return Response.json({ success: true, reviews });
  } catch (error) {
    console.error("Could not load reviews:", error);
    return Response.json({ message: "Could not load reviews." }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (!session?.user?.id) {
    return Response.json({ message: "Please sign in to leave a review." }, { status: 401 });
  }

  const { id } = await params;

  if (!mongoose.isValidObjectId(id)) {
    return Response.json({ message: "Invalid product ID." }, { status: 400 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  const result = reviewSchema.safeParse(body);

  if (!result.success) {
    return Response.json({ message: "Please enter a rating and review." }, { status: 400 });
  }

  try {
    await connectDB();

    const productExists = await Product.exists({ _id: id });
    if (!productExists) {
      return Response.json({ message: "Product not found." }, { status: 404 });
    }

    const orderExists = await Order.exists({
      user: session.user.id,
      status: "Delivered",
      "items.product": id,
    });

    if (!orderExists) {
      return Response.json(
        { message: "You can review this product after it has been delivered." },
        { status: 403 }
      );
    }

    const review = await Review.create({
      user: session.user.id,
      product: id,
      rating: result.data.rating,
      text: result.data.text,
    });
    revalidatePath(`/products/${id}`);
    revalidatePath("/admin/reviews");

    return Response.json(
      { message: "Your review has been saved.", id: review._id.toString() },
      { status: 201 }
    );
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      return Response.json(
        { message: "You have already reviewed this product." },
        { status: 409 }
      );
    }

    console.error("Could not save product review:", error);
    return Response.json({ message: "Could not save your review." }, { status: 500 });
  }
}
