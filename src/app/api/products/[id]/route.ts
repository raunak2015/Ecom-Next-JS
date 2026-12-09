import connectDB from "@/lib/mongodb";
import Product from "../../../../lib/model";
import { productSchema } from "../../../../lib/validation/product";
import { getSessionUser } from "@/lib/access";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await connectDB();

        const { id } = await params;

        if (!mongoose.isValidObjectId(id)) {
            return Response.json({ message: "Invalid product ID" }, { status: 400 });
        }

        const product = await Product.findById(id);

        if (!product) {
            return Response.json(
                { message: "Product not found" },
                { status: 404 }
            );
        }
        revalidatePath("/products");
        revalidatePath(`/products/${id}`);
        revalidatePath("/admin");
        revalidatePath("/admin/products");

        return Response.json({
            success: true,
            product,
        });
    } catch (error) {
        return Response.json(
            { message: "Something went wrong" },
            { status: 500 }
        );
    }
}

export async function PUT(request: Request,{ params }: { params: Promise<{ id: string }> }){
    try {
        const user = await getSessionUser();

        if (!user) {
            return Response.json({ message: "Please sign in" }, { status: 401 });
        }

        if (user.role !== "admin") {
            return Response.json({ message: "Admin access required" }, { status: 403 });
        }

        await connectDB();

        const { id } = await params;

        if (!mongoose.isValidObjectId(id)) {
            return Response.json({ message: "Invalid product ID" }, { status: 400 });
        }

        let body: unknown;
        try {
            body = await request.json();
        } catch {
            return Response.json(
                { message: "Invalid request body" },
                { status: 400 }
            );
        }

        const result = productSchema.safeParse(body);

        if (!result.success) {
            return Response.json(
                { message: "Invalid product data" },
                { status: 400 }
            );
        }

        const product = await Product.findByIdAndUpdate(
            id,
            result.data,
            { new: true }
        );

        if (!product) {
            return Response.json(
                { message: "Product not found" },
                { status: 404 }
            );
        }
        revalidatePath("/products");
        revalidatePath(`/products/${id}`);
        revalidatePath("/admin");
        revalidatePath("/admin/products");

        return Response.json({
            success: true,
            product,
        });

    } catch (error) {
        return Response.json(
            { message: "Something went wrong" },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await getSessionUser();

        if (!user) {
            return Response.json({ message: "Please sign in" }, { status: 401 });
        }

        if (user.role !== "admin") {
            return Response.json({ message: "Admin access required" }, { status: 403 });
        }

        await connectDB();

        const { id } = await params;

        if (!mongoose.isValidObjectId(id)) {
            return Response.json({ message: "Invalid product ID" }, { status: 400 });
        }

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return Response.json(
                { message: "Product not found" },
                { status: 404 }
            );
        }
        revalidatePath("/products");
        revalidatePath("/admin");
        revalidatePath("/admin/products");

        return Response.json({
            success: true,
            message: "Product deleted successfully",
        });

    } catch (error) {
        return Response.json(
            { message: "Something went wrong" },
            { status: 500 }
        );
    }
}