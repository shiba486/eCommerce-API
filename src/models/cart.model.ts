// src/models/cart.model.ts
import { ICart, ICartItem } from "@/types/cart.type";
import mongoose, { Schema, Document } from "mongoose";


const CartItemSchema = new Schema<ICartItem>({
  product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  quantity: { type: Number, default: 1 },
});

const CartSchema = new Schema<ICart>({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  items: [CartItemSchema],
});

export const Cart = mongoose.model<ICart>("Cart", CartSchema);
