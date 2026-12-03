import { auth } from "@/lib/auth";
import Cart from "@/lib/cart";
import connectDB from "@/lib/mongodb";
import Order from "@/lib/order";
import Product from "@/lib/model";
import { checkoutSchema } from "@/lib/validation/checkout";
import mongoose from "mongoose";

export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return Response.json({ message: "Please sign in to view your orders." }, { status: 401 });
  }

  try {
    await connectDB();
    const orders = await Order.find({ user: session.user.id })
      .sort({ createdAt: -1 })
      .select("items total paymentMethod paymentStatus status createdAt")
      .lean();

    return Response.json({ orders });
  } catch (error) {
    console.error("Could not load customer orders:", error);
    return Response.json({ message: "Could not load your orders." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return Response.json({ message: "Please sign in to place an order." }, { status: 401 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  const result = checkoutSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { message: "Please check your delivery information and cart." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
  } catch (error) {
    console.error("Could not connect before creating an order:", error);
    return Response.json({ message: "The store is temporarily unavailable." }, { status: 503 });
  }

  const dbSession = await mongoose.startSession();
  let orderId = "";
  let orderTotal = 0;

  try {
    await dbSession.withTransaction(async () => {
      const productIds = result.data.items.map((item) => item.productId);
      const products = await Product.find({
        _id: { $in: productIds },
      })
        .session(dbSession)
        .lean();
      const productsById = new Map(
        products.map((product) => [product._id.toString(), product])
      );
      const orderItems = [];

      for (const cartItem of result.data.items) {
        const product = productsById.get(cartItem.productId);

        if (!product) {
          throw new Error("PRODUCT_NOT_FOUND");
        }

        const updatedProduct = await Product.findOneAndUpdate(
          {
            _id: cartItem.productId,
            stock: { $gte: cartItem.quantity },
          },
          { $inc: { stock: -cartItem.quantity } },
          { new: true, session: dbSession }
        );

        if (!updatedProduct) {
          throw new Error("OUT_OF_STOCK");
        }

        orderItems.push({
          product: product._id,
          name: product.name,
          price: product.price,
          quantity: cartItem.quantity,
        });
      }

      orderTotal = orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      const [order] = await Order.create(
        [
          {
            user: session.user.id,
            items: orderItems,
            customer: {
              name: result.data.name,
              phone: result.data.phone,
              address: result.data.address,
            },
            total: orderTotal,
            paymentMethod: "COD",
            paymentStatus: "Pending",
            status: "Pending",
          },
        ],
        { session: dbSession }
      );

      await Cart.findOneAndUpdate(
        { user: session.user.id },
        { items: [] },
        { new: true, upsert: true, session: dbSession }
      );

      orderId = order._id.toString();
    });

    return Response.json(
      {
        success: true,
        message: "Your COD order has been placed.",
        order: { id: orderId, total: orderTotal, status: "Pending" },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "PRODUCT_NOT_FOUND") {
      return Response.json({ message: "A product in your cart no longer exists." }, { status: 404 });
    }

    if (error instanceof Error && error.message === "OUT_OF_STOCK") {
      return Response.json({ message: "A product does not have enough stock." }, { status: 409 });
    }

    console.error("Order creation failed:", error);
    return Response.json({ message: "Could not place your order. Please try again." }, { status: 500 });
  } finally {
    await dbSession.endSession();
  }
}
