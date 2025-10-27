import { Request, Response } from "express";
// custom module
import { Cart } from "@/models/cart.model";
import { Product } from "@/models/product.model";
import { Order } from "@/models/order.model";
import { logger } from "@/lib/winston";

interface AuthRequest extends Request {
  userId?: string;
}

export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ code: "AuthenticationError", message: "Unauthorized" });
      return;
    }

    const cart = await Cart.findOne({ user: req.userId }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      res.status(400).json({ code: "CartEmpty", message: "Cart is empty" });
      return;
    }

    let totalAmount = 0;

    // Check stock and calculate total
    for (const item of cart.items) {
      const product = await Product.findById(item.product._id);
      if (!product) {
        res.status(404).json({ code: "NotFound", message: `Product ${item.product._id} not found` });
        return;
      }
      if (product.stock < item.quantity) {
        res.status(400).json({ code: "StockError", message: `Not enough stock for ${product.name}` });
        return;
      }
      totalAmount += product.price * item.quantity;
    }

    // Create order items
 const orderItems = cart.items.map((item) => {
  const product = item.product as any; // or as ProductDocument if you have it typed
  return {
    product: product._id,
    quantity: item.quantity,
    price: product.price,
  };
});

    // Create Order
    const order = await Order.create({
      user: req.userId,
      items: orderItems,
      totalAmount,
      status: "completed",
    });

    // Reduce stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
    }

    // Clear cart
    cart.items = [];
    await cart.save();

    res.status(201).json({ message: "Order created successfully", order });
    logger.info(`User ${req.userId} created order ${order._id}`);
  } catch (err) {
    res.status(500).json({ code: "ServerError", message: "Internal Server Error", error: err });
    logger.error("Error creating order", err);
  }
};
