import { auth } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Order from "@/lib/order";
import mongoose from "mongoose";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (!session?.user?.id) {
    return Response.json({ message: "Please sign in to request a return." }, { status: 401 });
  }

  const { id } = await params;

  if (!mongoose.isValidObjectId(id)) {
    return Response.json({ message: "Invalid order ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const order = await Order.findOneAndUpdate(
      {
        _id: id,
        user: session.user.id,
        status: "Delivered",
      },
      { status: "Return Requested" },
      { new: true }
    ).select("_id status");

    if (!order) {
      return Response.json(
        { message: "Only delivered orders can be returned." },
        { status: 409 }
      );
    }

    return Response.json({ message: "Return requested.", status: order.status });
  } catch (error) {
    console.error("Could not request an order return:", error);
    return Response.json({ message: "Could not request a return." }, { status: 500 });
  }
}
