import {Router} from "express";
import { authRouter } from "./auth.route";
import { productRouter } from "./product.route";
import {cartRouter} from "./cart.route";
import { orderRouter } from "./order.route";


const rootRouter:Router = Router();

// auth router
rootRouter.use("/users/auth",authRouter);
rootRouter.use("/products",productRouter)
rootRouter.use("/carts",cartRouter)
rootRouter.use("/orders",orderRouter)
export {rootRouter};