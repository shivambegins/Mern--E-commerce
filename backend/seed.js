import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/product.model.js";

dotenv.config();

const sampleProducts = [
	// ── T-Shirts ──
	{
		name: "Classic Cotton T-Shirt",
		description: "Soft 100% cotton crew-neck tee, perfect for everyday wear.",
		price: 1999,
		image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
		category: "t-shirts",
		isFeatured: true,
	},
	{
		name: "Graphic Print T-Shirt",
		description: "Trendy graphic tee with bold artwork and a relaxed fit.",
		price: 2499,
		image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500",
		category: "t-shirts",
		isFeatured: false,
	},
	{
		name: "Striped Polo T-Shirt",
		description: "Smart-casual polo with contrast stripes and breathable fabric.",
		price: 2899,
		image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500",
		category: "t-shirts",
		isFeatured: false,
	},
	// ── Jeans ──
	{
		name: "Slim Fit Jeans",
		description: "Modern slim-fit denim with stretch for all-day comfort.",
		price: 4999,
		image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
		category: "jeans",
		isFeatured: true,
	},
	{
		name: "Relaxed Straight Jeans",
		description: "Classic straight-leg jeans with a relaxed, comfortable fit.",
		price: 4499,
		image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=500",
		category: "jeans",
		isFeatured: false,
	},
	// ── Shoes ──
	{
		name: "Running Shoes",
		description: "Lightweight running shoes with responsive cushioning.",
		price: 7499,
		image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
		category: "shoes",
		isFeatured: true,
	},
	{
		name: "Casual Sneakers",
		description: "Versatile everyday sneakers with a minimalist design.",
		price: 5799,
		image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",
		category: "shoes",
		isFeatured: false,
	},
	// ── Glasses ──
	{
		name: "Aviator Sunglasses",
		description: "Classic aviator-style sunglasses with UV400 protection.",
		price: 3999,
		image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
		category: "glasses",
		isFeatured: true,
	},
	{
		name: "Round Frame Glasses",
		description: "Retro round-frame glasses with blue-light blocking lenses.",
		price: 3299,
		image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=500",
		category: "glasses",
		isFeatured: false,
	},
	// ── Jackets ──
	{
		name: "Leather Biker Jacket",
		description: "Premium leather jacket with a classic biker silhouette.",
		price: 16599,
		image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
		category: "jackets",
		isFeatured: true,
	},
	{
		name: "Puffer Jacket",
		description: "Warm insulated puffer jacket for cold weather.",
		price: 12499,
		image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500",
		category: "jackets",
		isFeatured: false,
	},
	// ── Suits ──
	{
		name: "Classic Navy Suit",
		description: "Tailored two-piece navy suit for formal occasions.",
		price: 24999,
		image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500",
		category: "suits",
		isFeatured: true,
	},
	{
		name: "Charcoal Business Suit",
		description: "Professional charcoal suit with a modern slim cut.",
		price: 28999,
		image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500",
		category: "suits",
		isFeatured: false,
	},
	// ── Bags ──
	{
		name: "Leather Backpack",
		description: "Stylish leather backpack with laptop compartment.",
		price: 6599,
		image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500",
		category: "bags",
		isFeatured: false,
	},
	{
		name: "Canvas Tote Bag",
		description: "Eco-friendly canvas tote for shopping and daily use.",
		price: 2499,
		image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
		category: "bags",
		isFeatured: false,
	},
];

const seedProducts = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI);
		console.log("MongoDB connected");

		await Product.deleteMany(); // Clear existing products
		console.log("Existing products cleared");

		await Product.insertMany(sampleProducts);
		console.log("Sample products added");

		process.exit(0);
	} catch (error) {
		console.error("Error seeding products:", error);
		process.exit(1);
	}
};

seedProducts();