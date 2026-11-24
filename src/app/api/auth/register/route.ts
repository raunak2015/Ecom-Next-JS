import connectDB from "@/lib/mongodb";
import User from "../../../../lib/user";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/lib/validation/auth";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const result = registerSchema.safeParse(body);

        if (!result.success) {
            return Response.json(
                { message: "Invalid registration details", errors: result.error.flatten() },
                { status: 400 }
            );
        }

        await connectDB();

        const { name, email, password } = result.data;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return Response.json(
                { message: "User already exists" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword,
        });

        return Response.json(
            {
                success: true,
                message: "User registered successfully",
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Registration failed:", error);

        return Response.json(
            { message: "Registration is temporarily unavailable. Please try again later." },
            { status: 503 }
        );
    }
}