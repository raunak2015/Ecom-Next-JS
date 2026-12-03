import { auth } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Order from "@/lib/order";
import { redirect } from "next/navigation";
import ReturnRequestButton from "@/components/ReturnRequestButton";

type OrderItem = {
  name: string;
  price: number;
  quantity: number;
};

type CustomerOrder = {
  _id: { toString: () => string };
  createdAt: Date;
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  customer: { name: string; phone: string; address: string };
};

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  let orders: CustomerOrder[];

  try {
    await connectDB();
    orders = await Order.find({ user: session.user.id })
      .sort({ createdAt: -1 })
      .lean();
  } catch (error) {
    console.error("Could not load customer orders:", error);

    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-xl border bg-white p-6">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="mt-4 text-red-600">Could not load your orders. Please try again later.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">My Orders</h1>

        {orders.length === 0 ? (
          <div className="rounded-xl border bg-white p-8 text-center">
            <p className="text-lg text-gray-600">You have not placed any orders yet.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <article key={order._id.toString()} className="rounded-xl border bg-white p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Order #{order._id.toString().slice(-8)}
                    </h2>
                    <p className="text-sm text-gray-600">
                      Placed {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="font-semibold text-blue-700">{order.status}</p>
                </div>

                <div className="mt-4 space-y-3">
                  {order.items.map((item, index) => (
                    <div
                      key={`${order._id.toString()}-${index}`}
                      className="flex justify-between gap-4 text-sm text-gray-700"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 border-t pt-4 text-sm text-gray-700">
                  <p>Payment: {order.paymentMethod} ({order.paymentStatus})</p>
                  <p className="mt-1">Recipient: {order.customer.name} · {order.customer.phone}</p>
                  <p className="mt-1">Delivery address: {order.customer.address}</p>
                  <p className="mt-2 text-lg font-bold text-gray-900">
                    Total: ₹{order.total.toLocaleString("en-IN")}
                  </p>
                </div>

                {order.status === "Delivered" && (
                  <ReturnRequestButton orderId={order._id.toString()} />
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
