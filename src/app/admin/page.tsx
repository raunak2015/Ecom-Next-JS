import AdminPanel from "@/components/AdminPanel";
import LogoutButton from "@/components/LogoutButton";
import connectDB from "@/lib/mongodb";
import Order from "@/lib/order";
import Product from "@/lib/model";
import Revenue from "@/lib/revenue";
import User from "@/lib/user";

export const dynamic = "force-dynamic";

type AdminOrderItem = {
  name: string;
  price: number;
  quantity: number;
};

export default async function AdminPage() {
  await connectDB();

  const [userCount, productCount, orderCount, revenueRows, productRows, orderRows] =
    await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Revenue.aggregate([
        { $match: { status: "Recorded" } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),
      Product.find().sort({ createdAt: -1 }).lean(),
      Order.find().sort({ createdAt: -1 }).lean(),
    ]);

  const products = productRows.map((product) => ({
    id: product._id.toString(),
    name: product.name,
    price: product.price,
    category: product.category,
    description: product.description,
    image: product.image || "",
    stock: product.stock,
  }));

  const orders = orderRows.map((order) => ({
    id: order._id.toString(),
    customerName: order.customer.name,
    customerPhone: order.customer.phone,
    deliveryAddress: order.customer.address,
    createdAt: order.createdAt.toISOString(),
    items: order.items.map((item: AdminOrderItem) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    total: order.total,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    status: order.status,
  }));

  const revenue = Number(revenueRows[0]?.total || 0);

  return (
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-4 rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-widest text-[#2874F0]">
              Store Management
            </p>
            <h1 className="mt-1 text-3xl font-bold text-[#212121]">Admin Dashboard</h1>
            <p className="mt-1 text-[16px] text-[#666666]">
              Manage products, customer orders, and store metrics.
            </p>
          </div>
          <LogoutButton className="h-[40px] rounded-[2px] bg-[#2A55E5] px-5 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]" />
        </div>

        <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-medium text-[#666666]">Users</p>
            <p className="mt-1 text-2xl font-bold text-[#212121]">{userCount}</p>
          </div>
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-medium text-[#666666]">Products</p>
            <p className="mt-1 text-2xl font-bold text-[#212121]">{productCount}</p>
          </div>
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-medium text-[#666666]">Orders</p>
            <p className="mt-1 text-2xl font-bold text-[#212121]">{orderCount}</p>
          </div>
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-medium text-[#666666]">Revenue</p>
            <p className="mt-1 text-2xl font-bold text-[#2874F0]">
              ₹{revenue.toLocaleString("en-IN")}
            </p>
          </div>
        </section>

        <div className="mt-8">
          <AdminPanel products={products} orders={orders} />
        </div>
      </div>
    </main>
  );
}
