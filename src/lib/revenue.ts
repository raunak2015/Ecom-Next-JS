import mongoose from "mongoose";

const RevenueSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      unique: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["Recorded", "Reversed"],
      default: "Recorded",
      required: true,
    },
  },
  { timestamps: true }
);

const Revenue =
  mongoose.models.Revenue || mongoose.model("Revenue", RevenueSchema);

export default Revenue;
