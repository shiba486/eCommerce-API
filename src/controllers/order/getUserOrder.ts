// src/controllers/order/getUserOrders.ts
import { Request, Response } from "express";
import { Order } from "@/models/order.model";
import { logger } from "@/lib/winston";

interface AuthRequest extends Request {
  userId?: string;
}

export const getUserOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ code: "AuthenticationError", message: "Unauthorized" });
      return;
    }

    const orders = await Order.find({ user: req.userId }).populate("items.product");

    res.status(200).json({ message: "User orders retrieved", orders });
    logger.info(`User ${req.userId} retrieved their orders`);
  } catch (err) {
    res.status(500).json({ code: "ServerError", message: "Internal Server Error", error: err });
    logger.error("Error retrieving user orders", err);
  }
};
