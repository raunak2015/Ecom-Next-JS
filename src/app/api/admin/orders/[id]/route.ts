import { getSessionUser } from "@/lib/access";
import connectDB from "@/lib/mongodb";
import Order from "@/lib/order";
import Product from "@/lib/model";
import Revenue from "@/lib/revenue";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";

type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Return Requested"
  | "Returned";

const allowedChanges: Record<OrderStatus, OrderStatus[]> = {
  Pending: ["Confirmed", "Cancelled"],
  Confirmed: ["Shipped", "Cancelled"],
  Shipped: ["Delivered"],
  Delivered: [],
  Cancelled: [],
  "Return Requested": ["Returned", "Delivered"],
  Returned: [],
};

const orderStatuses: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Return Requested",
  "Returned",
];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();

  if (!user) {
    return Response.json({ message: "Please sign in." }, { status: 401 });
  }

  if (user.role !== "admin") {
    return Response.json({ message: "Admin access required." }, { status: 403 });
  }

  const { id } = await params;

  if (!mongoose.isValidObjectId(id)) {
    return Response.json({ message: "Invalid order ID." }, { status: 400 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("status" in body) ||
    typeof body.status !== "string" ||
    !orderStatuses.includes(body.status as OrderStatus)
  ) {
    return Response.json({ message: "Invalid order status." }, { status: 400 });
  }

  const nextStatus = body.status as OrderStatus;

  try {
    await connectDB();
    const dbSession = await mongoose.startSession();

    try {
      await dbSession.withTransaction(async () => {
        const order = await Order.findById(id).session(dbSession);

        if (!order) {
          throw new Error("ORDER_NOT_FOUND");
        }

        if (!allowedChanges[order.status as OrderStatus].includes(nextStatus)) {
          throw new Error("INVALID_STATUS_CHANGE");
        }

        const update: { status: OrderStatus; paymentStatus?: string } = {
          status: nextStatus,
        };

        if (nextStatus === "Delivered") {
          update.paymentStatus = "Paid";
        } else if (nextStatus === "Returned") {
          update.paymentStatus = "Refunded";
        }

        const updatedOrder = await Order.findOneAndUpdate(
          { _id: id, status: order.status },
          { $set: update },
          { new: true, session: dbSession }
        );

        if (!updatedOrder) {
          throw new Error("ORDER_CHANGED");
        }

        if (nextStatus === "Cancelled" || nextStatus === "Returned") {
          for (const item of order.items) {
            await Product.updateOne(
              { _id: item.product },
              { $inc: { stock: item.quantity } },
              { session: dbSession }
            );
          }
        }

        if (nextStatus === "Delivered") {
          await Revenue.findOneAndUpdate(
            { order: order._id },
            {
              $set: { amount: order.total, status: "Recorded" },
              $setOnInsert: { order: order._id },
            },
            { upsert: true, session: dbSession }
          );
        } else if (nextStatus === "Returned") {
          await Revenue.updateOne(
            { order: order._id },
            { $set: { status: "Reversed" } },
            { session: dbSession }
          );
        }
      });
      revalidatePath("/admin");
      revalidatePath("/admin/orders");
      revalidatePath("/orders");
    } finally {
      await dbSession.endSession();
    }

    return Response.json({ message: "Order status updated.", status: nextStatus });
  } catch (error) {
    if (error instanceof Error && error.message === "ORDER_NOT_FOUND") {
      return Response.json({ message: "Order not found." }, { status: 404 });
    }

    if (
      error instanceof Error &&
      (error.message === "INVALID_STATUS_CHANGE" || error.message === "ORDER_CHANGED")
    ) {
      return Response.json(
        { message: "That order status change is not allowed." },
        { status: 409 }
      );
    }

    console.error("Could not update order status:", error);
    return Response.json({ message: "Could not update order status." }, { status: 500 });
  }
}
