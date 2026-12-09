import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            unique: true,
            sparse: true,
        },
        name: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        category: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        image: {
            type: String,
            default: "",
        },
        stock: {
            type: Number,
            required: true,
            default: 0,
        },
    },
    { timestamps: true }
);
const Product =
    mongoose.models.Product || mongoose.model("Product", ProductSchema);

export default Product;