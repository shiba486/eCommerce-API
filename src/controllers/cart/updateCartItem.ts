// src/controllers/cart/updateCartItem.ts
import { Request, Response } from "express";
import { Cart } from "@/models/cart.model";
import { Product } from "@/models/product.model";
import { logger } from "@/lib/winston";

interface AuthRequest extends Request {
  userId?: string;
}

export const updateCartItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ code: "AuthenticationError", message: "Unauthorized" });
      return;
    }

    const { productId, quantity } = req.body;
    if (!productId || !quantity || quantity <= 0) {
      res.status(400).json({ code: "ValidationError", message: "Invalid product or quantity" });
      return;
    }

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404).json({ code: "NotFound", message: "Product not found" });
      return;
    }

    if (product.stock < quantity) {
      res.status(400).json({ code: "StockError", message: "Not enough stock" });
      return;
    }

    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      res.status(404).json({ code: "NotFound", message: "Cart not found" });
      return;
    }

    const item = cart.items.find((i) => i.product.toString() === productId);
    if (!item) {
      res.status(404).json({ code: "NotFound", message: "Product not in cart" });
      return;
    }

    item.quantity = quantity;
    await cart.save();

    res.status(200).json({ message: "Cart updated successfully", cart });
    logger.info(`User ${req.userId} updated quantity for product ${productId}`);
  } catch (err) {
    res.status(500).json({ code: "ServerError", message: "Internal Server Error", error: err });
    logger.error("Error updating cart item", err);
  }
};
