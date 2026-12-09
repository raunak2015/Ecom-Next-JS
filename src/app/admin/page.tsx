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
      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-xl border bg-white p-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-4 text-red-600">
            Could not load admin information. Please try again later.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your store and review recent activity.</p>

        <section className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">Users</p>
            <p className="mt-1 text-2xl font-bold">{dashboardData.userCount}</p>
          </div>
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">Products</p>
            <p className="mt-1 text-2xl font-bold">{dashboardData.productCount}</p>
          </div>
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">Orders</p>
            <p className="mt-1 text-2xl font-bold">{dashboardData.orderCount}</p>
          </div>
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">Recorded Revenue</p>
            <p className="mt-1 text-2xl font-bold">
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
