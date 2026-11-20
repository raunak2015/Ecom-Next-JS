import mongoose from "mongoose";

export default async function connectDB() {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        throw new Error("MONGODB_URI is not configured.");
    }

    await mongoose.connect(mongoUri);
    console.log("Database connected successfully");
}