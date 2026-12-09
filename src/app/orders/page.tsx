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
      <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-[1200px] rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
          <h1 className="text-3xl font-bold text-[#212121]">My Orders</h1>
          <p className="mt-4 text-[#E83F01]">Could not load your orders. Please try again later.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="mb-6 text-3xl font-bold text-[#212121]">My Orders</h1>

        {orders.length === 0 ? (
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-8 text-center shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[18px] text-[#666666]">You have not placed any orders yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <article key={order._id.toString()} className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-[#212121]">
                      Order #{order._id.toString().slice(-8)}
                    </h2>
                    <p className="text-[12px] text-[#666666]">
                      Placed {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="rounded-[12px] bg-[#F0F0F0] px-3 py-1 text-[12px] font-semibold text-[#2874F0]">{order.status}</p>
                </div>

                <div className="mt-4 space-y-2">
                  {order.items.map((item, index) => (
                    <div
                      key={`${order._id.toString()}-${index}`}
                      className="flex justify-between gap-4 text-[14px] text-[#333333]"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 border-t border-[#F5F5F5] pt-4 text-[14px] text-[#666666]">
                  <p>Payment: {order.paymentMethod} ({order.paymentStatus})</p>
                  <p className="mt-1">Recipient: {order.customer.name} · {order.customer.phone}</p>
                  <p className="mt-1">Delivery address: {order.customer.address}</p>
                  <p className="mt-2 text-lg font-bold text-[#212121]">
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
