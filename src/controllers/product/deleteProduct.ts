// src/controllers/product/deleteProduct.ts
import { Request, Response } from "express";
import { Product } from "@/models/product.model";
import { logger } from "@/lib/winston";

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const productId = req.params.id;

    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      res.status(404).json({ code: "NotFound", message: "Product not found" });
      return;
    }

    res.status(200).json({ message: "Product deleted successfully" });
    logger.info(`Product ${productId} deleted`);
  } catch (err) {
    res.status(500).json({ code: "ServerError", message: "Internal Server Error", error: err });
    logger.error("Error deleting product", err);
  }
};
