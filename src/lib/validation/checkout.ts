import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(20),
  address: z.string().trim().min(8, "Enter your full delivery address."),
  items: z
    .array(
      z.object({
        productId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid product."),
        quantity: z.number().int().min(1),
      })
    )
    .min(1, "Your cart is empty."),
}).refine(
  (checkout) =>
    new Set(checkout.items.map((item) => item.productId)).size ===
    checkout.items.length,
  { path: ["items"], message: "A product appears more than once in your cart." }
);
