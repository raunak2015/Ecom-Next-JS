import mongoose from "mongoose";

const OUT_OF_STOCK_PRODUCT = "Retro Digital Camera";

const products = [
  {
    name: OUT_OF_STOCK_PRODUCT,
    price: 8999,
    category: "Electronics",
    description: "A compact digital camera with a nostalgic look and simple controls.",
    image: "/images/products/retro-digital-camera.jpg",
    stock: 0,
  },
  {
    name: "Wireless Noise-Cancelling Headphones",
    price: 3499,
    category: "Electronics",
    description: "Comfortable wireless headphones with clear sound and active noise cancellation.",
    image: "/images/products/wireless-headphones.jpg",
    stock: 10,
  },
  {
    name: "Linen Everyday Shirt",
    price: 1299,
    category: "Clothing",
    description: "A breathable, relaxed-fit linen shirt for warm days and easy layering.",
    image: "/images/products/linen-everyday-shirt.jpg",
    stock: 10,
  },
  {
    name: "Classic Cotton Hoodie",
    price: 1899,
    category: "Clothing",
    description: "A soft cotton-blend hoodie with a practical fit for everyday wear.",
    image: "/images/products/classic-cotton-hoodie.jpg",
    stock: 10,
  },
  {
    name: "Minimalist Leather Wallet",
    price: 799,
    category: "Accessories",
    description: "A slim wallet with essential card slots and a clean, timeless design.",
    image: "/images/products/minimalist-leather-wallet.jpg",
    stock: 10,
  },
  {
    name: "Stainless Steel Water Bottle",
    price: 599,
    category: "Accessories",
    description: "A reusable insulated bottle designed to keep drinks at a steady temperature.",
    image: "/images/products/stainless-steel-water-bottle.jpg",
    stock: 10,
  },
  {
    name: "Ceramic Pour-Over Coffee Set",
    price: 1499,
    category: "Home & Kitchen",
    description: "A ceramic dripper and matching mug for a simple, balanced coffee routine.",
    image: "/images/products/ceramic-coffee-set.jpg",
    stock: 10,
  },
  {
    name: "Soft Knit Throw Blanket",
    price: 2199,
    category: "Home & Kitchen",
    description: "A cozy knit throw that adds a warm layer to sofas, chairs, and beds.",
    image: "/images/products/soft-knit-throw-blanket.jpg",
    stock: 10,
  },
  {
    name: "The Art of Everyday Cooking",
    price: 899,
    category: "Books",
    description: "An approachable collection of recipes and techniques for home cooks.",
    image: "/images/products/everyday-cooking-book.jpg",
    stock: 10,
  },
  {
    name: "Illustrated Atlas of Space",
    price: 749,
    category: "Books",
    description: "A richly illustrated introduction to planets, stars, and the wider universe.",
    image: "/images/products/atlas-of-space-book.jpg",
    stock: 10,
  },
  {
    name: "Resistance Band Training Set",
    price: 699,
    category: "Sports & Outdoors",
    description: "A versatile set of resistance bands for strength and mobility workouts.",
    image: "/images/products/resistance-band-set.jpg",
    stock: 10,
  },
  {
    name: "Foldable Exercise Mat",
    price: 1599,
    category: "Sports & Outdoors",
    description: "A supportive, easy-to-store mat for stretching, yoga, and floor exercises.",
    image: "/images/products/foldable-exercise-mat.jpg",
    stock: 10,
  },
];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "" },
    stock: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

async function seedProducts() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured in .env.local.");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  for (const product of products) {
    await Product.updateOne(
      { name: product.name },
      { $set: product },
      { upsert: true }
    );
  }

  const outOfStockProduct = await Product.findOne({
    name: OUT_OF_STOCK_PRODUCT,
  }).select("_id");

  if (!outOfStockProduct) {
    throw new Error(`Could not find the designated product: ${OUT_OF_STOCK_PRODUCT}.`);
  }

  const inventory = await Product.find()
    .select("_id stock")
    .lean();
  const productsToRestock = inventory
    .filter(
      (product) =>
        product._id.toString() !== outOfStockProduct._id.toString() &&
        (!Number.isFinite(product.stock) || product.stock <= 0)
    )
    .map((product) => product._id);

  if (productsToRestock.length > 0) {
    await Product.updateMany(
      { _id: { $in: productsToRestock } },
      { $set: { stock: 10 } }
    );
  }

  await Product.updateOne(
    { _id: outOfStockProduct._id },
    { $set: { stock: 0 } }
  );

  const finalInventory = await Product.find().select("name stock").lean();
  const outOfStock = finalInventory.filter(
    (product) => !Number.isFinite(product.stock) || product.stock <= 0
  );

  if (
    outOfStock.length !== 1 ||
    outOfStock[0].name !== OUT_OF_STOCK_PRODUCT
  ) {
    throw new Error(
      `Inventory verification failed: expected only "${OUT_OF_STOCK_PRODUCT}" to be out of stock.`
    );
  }

  console.log(
    `Added or updated ${products.length} catalog products. ${finalInventory.length - 1} products are in stock; "${OUT_OF_STOCK_PRODUCT}" is out of stock.`
  );
}

try {
  await seedProducts();
} finally {
  await mongoose.disconnect();
}
