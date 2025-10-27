import { Router } from "express";
// custom module
import { authMiddleware } from "@/middlewares/auth.middleware";

import { createProduct } from "@/controllers/product/createProduct";
import { getProducts } from "@/controllers/product/getProduct";
import { getProductById } from "@/controllers/product/getProductById";
import { updateProduct } from "@/controllers/product/updateProduct";
import { deleteProduct } from "@/controllers/product/deleteProduct";
import { errorHandler } from "@/helpers/errorHandler";
import { upload } from "@/middlewares/multer.middleware";

const productRouter = Router();

// Admin route
productRouter.post("/create", [authMiddleware,upload.single("file")], errorHandler(createProduct));
productRouter.put("/update/:id", [authMiddleware,upload.single("file")], errorHandler(updateProduct));
productRouter.delete("/delete/:id", authMiddleware, errorHandler(deleteProduct));

// Public routes
productRouter.get("/", errorHandler(getProducts));
productRouter.get("/:id", errorHandler(getProductById));




export {productRouter};
