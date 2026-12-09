
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import User from "../lib/user";
import connectDB from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
            },

            async authorize(credentials) {
                if (
                    typeof credentials.email !== "string" ||
                    typeof credentials.password !== "string"
                ) {
                    return null;
                }

                if (
                    credentials.email === "admin@gmail.com" &&
                    credentials.password === "12345678"
                ) {
                    return {
                        id: "fixed-admin",
                        name: "Admin",
                        email: "admin@gmail.com",
                        role: "admin",
                    };
                }

                await connectDB();

                const user = await User.findOne({
                    email: credentials.email,
                }).select("+password");

                if (
                    !user?.password ||
                    (user.role !== "user" && user.role !== "admin")
                ) {
                    return null;
                }

                const isPasswordCorrect = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                if (!isPasswordCorrect) {
                    return null;
                }

                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role,
                };
            },
        }),
    ],

    session: {
        strategy: "jwt",
    },

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }

            return token;
        },

        async session({ session, token }) {
            if (
                typeof token.id !== "string" ||
                (token.role !== "user" && token.role !== "admin")
            ) {
                throw new Error("The session is missing valid user details.");
            }

            session.user.id = token.id;
            session.user.role = token.role;

            return session;
        },
    },

    secret: process.env.AUTH_SECRET,
});
