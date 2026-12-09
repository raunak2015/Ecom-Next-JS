import AdminPanel from "@/components/AdminPanel";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Order from "@/lib/order";
import Product from "@/lib/model";
import Revenue from "@/lib/revenue";
import User from "@/lib/user";
import { redirect } from "next/navigation";

type AdminProduct = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  stock: number;
};

type AdminOrderItem = {
  name: string;
  price: number;
  quantity: number;
};

type AdminOrder = {
  id: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  createdAt: string;
  items: AdminOrderItem[];
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
};

type DashboardData = {
  userCount: number;
  productCount: number;
  orderCount: number;
  revenue: number;
  products: AdminProduct[];
  orders: AdminOrder[];
};

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    redirect("/dashboard");
  }

  let dashboardData: DashboardData | null = null;

  try {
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
        Product.find().select("name price category description image stock").lean(),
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

    dashboardData = {
      userCount,
      productCount,
      orderCount,
      revenue: Number(revenueRows[0]?.total || 0),
      products,
      orders,
    };
  } catch (error) {
    console.error("Could not load admin dashboard:", error);
  }

  if (!dashboardData) {
    return (
      <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-[1200px] rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
          <h1 className="text-3xl font-bold text-[#212121]">Admin Dashboard</h1>
          <p className="mt-4 text-[#E83F01]">
            Could not load admin information. Please try again later.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="text-3xl font-bold text-[#212121]">Admin Dashboard</h1>
        <p className="mt-2 text-[16px] text-[#666666]">Manage your store and review recent activity.</p>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-medium text-[#666666]">Users</p>
            <p className="mt-1 text-2xl font-bold text-[#212121]">{dashboardData.userCount}</p>
          </div>
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-medium text-[#666666]">Products</p>
            <p className="mt-1 text-2xl font-bold text-[#212121]">{dashboardData.productCount}</p>
          </div>
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-medium text-[#666666]">Orders</p>
            <p className="mt-1 text-2xl font-bold text-[#212121]">{dashboardData.orderCount}</p>
          </div>
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-medium text-[#666666]">Recorded Revenue</p>
            <p className="mt-1 text-2xl font-bold text-[#2874F0]">
              ₹{dashboardData.revenue.toLocaleString("en-IN")}
            </p>
          </div>
        </section>

        <div className="mt-8">
          <AdminPanel products={dashboardData.products} orders={dashboardData.orders} />
        </div>
      </div>
    </main>
  );
}
