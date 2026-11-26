import connectDB from "@/lib/mongodb";
import Product from "../../../lib/model";
import { productSchema } from "../../../lib/validation/product";
import { getSessionUser } from "@/lib/access";

export async function GET() {
    const user = await getSessionUser();

    if (!user) {
        return Response.json({ message: "Please sign in to view products." }, { status: 401 });
    }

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

        await connectDB();

        const body = await request.json();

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

        const product = await Product.create(result.data);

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
