// src/controllers/product/createProduct.ts
import { Request, Response } from "express";
import { Product } from "@/models/product.model";
import { uploadOnCloudinary } from "@/helpers/cloudinary";
import { logger } from "@/lib/winston";

// Extend Express Request type for file upload
interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

export const createProduct = async (req: MulterRequest, res: Response): Promise<void> => {
  try {
    const { name, description, price, stock } = req.body;

    let images: string[] = [];

    // If image file uploaded via Multer
    if (req.file?.path) {
      const imageUrl = await uploadOnCloudinary(req.file.path);
      images.push(imageUrl);
    } else if (req.body.images) {
      // If multiple image URLs are provided
      images = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
    }

    const product = await Product.create({ name, description, price, stock, images });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });

    logger.info(`Product ${name} created`);
  } catch (err) {
    console.log("pppppppppppppppppppp:",err)
    res.status(500).json({
      code: "ServerError",
      message: "Internal Server Error",
      error: err,
    });
    logger.error("Error creating product", err);
  }
};
