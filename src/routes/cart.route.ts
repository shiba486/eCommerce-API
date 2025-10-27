import { Router } from "express";
// custom module
import { authMiddleware } from "@/middlewares/auth.middleware";
import { addToCart } from "@/controllers/cart/addToCart";
import { getCart } from "@/controllers/cart/getCart";
import { updateCartItem } from "@/controllers/cart/updateCartItem";
import { removeCartItem } from "@/controllers/cart/removeCartItem";

const cartRouter = Router();

cartRouter.post("/add", authMiddleware, addToCart);
cartRouter.get("/", authMiddleware, getCart);
cartRouter.put("/update", authMiddleware, updateCartItem);
cartRouter.delete("/remove", authMiddleware, removeCartItem);

export {cartRouter};
