// src/controllers/cart/addToCart.ts
import { Request, Response } from "express";
import { Cart } from "@/models/cart.model";
import { Product } from "@/models/product.model";
import { logger } from "@/lib/winston";

// Extend Request to include userId from auth middleware
interface AuthRequest extends Request {
  userId?: string;
}

export const addToCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ code: "AuthenticationError", message: "Unauthorized" });
      return;
    }

    const { productId, quantity } = req.body;

    // Validate input
    if (!productId || !quantity || quantity <= 0) {
      res.status(400).json({ code: "ValidationError", message: "Invalid product or quantity" });
      return;
    }

    // Check if product exists and has enough stock
    const product = await Product.findById(productId);
    if (!product) {
      res.status(404).json({ code: "NotFound", message: "Product not found" });
      return;
    }
    if (product.stock < quantity) {
      res.status(400).json({ code: "StockError", message: "Not enough stock" });
      return;
    }

    // Get or create cart
    let cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      cart = await Cart.create({ user: req.userId, items: [] });
    }

    // Check if product already in cart
    const existingItem = cart.items.find((item) => item.product.toString() === productId);
    if (existingItem) {
      existingItem.quantity += quantity; // Increase quantity
    } else {
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();

    res.status(200).json({
      message: "Product added to cart successfully",
      cart,
    });

    logger.info(`User ${req.userId} added product ${productId} to cart`);
  } catch (err) {
    res.status(500).json({ code: "ServerError", message: "Internal Server Error", error: err });
    logger.error("Error adding product to cart", err);
  }
};
