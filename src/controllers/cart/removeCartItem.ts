// src/controllers/cart/removeCartItem.ts
import { Request, Response } from "express";
import { Cart } from "@/models/cart.model";
import { logger } from "@/lib/winston";

interface AuthRequest extends Request {
  userId?: string;
}

export const removeCartItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ code: "AuthenticationError", message: "Unauthorized" });
      return;
    }

    const { productId } = req.body;
    if (!productId) {
      res.status(400).json({ code: "ValidationError", message: "Product ID required" });
      return;
    }

    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      res.status(404).json({ code: "NotFound", message: "Cart not found" });
      return;
    }

    cart.items = cart.items.filter((item) => item.product.toString() !== productId);
    await cart.save();

    res.status(200).json({ message: "Product removed from cart", cart });
    logger.info(`User ${req.userId} removed product ${productId} from cart`);
  } catch (err) {
    res.status(500).json({ code: "ServerError", message: "Internal Server Error", error: err });
    logger.error("Error removing cart item", err);
  }
};
