// src/controllers/product/updateProduct.ts
import { Request, Response } from "express";
import { Product } from "@/models/product.model";
import { uploadOnCloudinary } from "@/helpers/cloudinary";
import { logger } from "@/lib/winston";

interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

export const updateProduct = async (req: MulterRequest, res: Response): Promise<void> => {
  try {
    const productId = req.params.id;

    // Explicitly parse fields from req.body
    const { name, description, price, stock } = req.body;
    const updates: any = {};

    if (name) updates.name = name;
    if (description) updates.description = description;
    if (price) updates.price = Number(price); // convert string to number
    if (stock) updates.stock = Number(stock); // convert string to number

    // Handle image upload
    if (req.file?.path) {
      const imageUrl = await uploadOnCloudinary(req.file.path);
      updates.images = imageUrl;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { $set: updates },
      { new: true }
    );

    if (!updatedProduct) {
      res.status(404).json({ code: "NotFound", message: "Product not found" });
      return;
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });

    logger.info(`Product ${productId} updated`);
  } catch (err) {
    res.status(500).json({ code: "ServerError", message: "Internal Server Error", error: err });
    logger.error("Error updating product", err);
  }
};
