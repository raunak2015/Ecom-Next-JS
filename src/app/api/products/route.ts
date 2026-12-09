import connectDB from "@/lib/mongodb";
import Product from "../../../lib/model";
import { productSchema } from "../../../lib/validation/product";
import { getSessionUser } from "@/lib/access";
import { revalidatePath } from "next/cache";

export async function GET() {
    try {
        await connectDB();

        const products = await Product.find();

        return Response.json({
            success: true,
            products,
        });
    } catch (error) {
        console.log(error);

        return Response.json(
            { success: false, message: "Failed to fetch products" },
            { status: 500 }
        );
    }
}
export async function POST(request: Request) {
    try {
        const user = await getSessionUser();

        if (!user) {
            return Response.json({ message: "Please sign in" }, { status: 401 });
        }

        if (user.role !== "admin") {
            return Response.json({ message: "Admin access required" }, { status: 403 });
        }

        let body: unknown;
        try {
            body = await request.json();
        } catch {
            return Response.json(
                { success: false, message: "Invalid request body" },
                { status: 400 }
            );
        }

        const result = productSchema.safeParse(body);

        if (!result.success) {
            return Response.json(
                {
                    success: false,
                    errors: result.error.flatten(),
                },
                { status: 400 }
            );
        }

        await connectDB();
        const product = await Product.create(result.data);
        revalidatePath("/products");
        revalidatePath("/admin");
        revalidatePath("/admin/products");

        return Response.json(
            {
                success: true,
                message: "Product created successfully",
                product,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Failed to create product:", error);

        return Response.json(
            { success: false, message: "Failed to create product" },
            { status: 500 }
        );
    }
}
