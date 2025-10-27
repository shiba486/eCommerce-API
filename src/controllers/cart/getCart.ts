// src/controllers/cart/getCart.ts
import { Request, Response } from "express";
import { Cart } from "@/models/cart.model";
import { logger } from "@/lib/winston";

interface AuthRequest extends Request {
  userId?: string;
}

export const getCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ code: "AuthenticationError", message: "Unauthorized" });
      return;
    }

    const cart = await Cart.findOne({ user: req.userId }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      res.status(200).json({ message: "Cart is empty", cart: { items: [] } });
      return;
    }

    res.status(200).json({ message: "Cart retrieved successfully", cart });
    logger.info(`User ${req.userId} retrieved their cart`);
  } catch (err) {
    res.status(500).json({ code: "ServerError", message: "Internal Server Error", error: err });
    logger.error("Error retrieving cart", err);
  }
};
