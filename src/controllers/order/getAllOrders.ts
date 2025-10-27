import { Request, Response } from "express";
import { Order } from "@/models/order.model";
import { logger } from "@/lib/winston";

export const getAllOrders = async (req: Request, res: Response): Promise<void> => {
  try {
    const orders = await Order.find().populate("user", "email username");
    res.status(200).json({
      message: "All orders fetched successfully",
      count: orders.length,
      orders,
    });
    logger.info("Admin fetched all orders");
  } catch (err) {
    res.status(500).json({
      code: "ServerError",
      message: "Internal Server Error",
      error: err,
    });
    logger.error("Error fetching orders", err);
  }
};
