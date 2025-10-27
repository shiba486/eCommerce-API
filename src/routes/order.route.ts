// src/routes/order.routes.ts
import { Router } from "express";
import { adminMiddleware, authMiddleware } from "@/middlewares/auth.middleware";
import { createOrder } from "@/controllers/order/createOrder";
import { getUserOrders } from "@/controllers/order/getUserOrder";
import { getAllOrders } from "@/controllers/order/getAllOrders";

const orderRouter = Router();

orderRouter.post("/checkout", authMiddleware, createOrder);
orderRouter.get("/my-orders", authMiddleware, getUserOrders);
orderRouter.get("/all-orders", [authMiddleware,adminMiddleware], getAllOrders); // admin only

export {orderRouter};
