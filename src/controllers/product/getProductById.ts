// src/controllers/product/getProductById.ts
import { Request, Response } from "express";
import { Product } from "@/models/product.model";
import { logger } from "@/lib/winston";

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId);

    if (!product) {
      res.status(404).json({
        code: "NotFound",
        message: "Product not found",
      });
      return;
    }

    res.status(200).json({
      message: "Product retrieved successfully",
      product,
    });
  } catch (err) {
    logger.error("Error fetching product by ID", err);
    res.status(500).json({
      code: "ServerError",
      message: "Internal Server Error",
      error: err,
    });
  }
};
