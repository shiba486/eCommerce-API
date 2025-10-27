// src/controllers/product/getProducts.ts
import { Request, Response } from "express";
import { Product } from "@/models/product.model";
import { logger } from "@/lib/winston";

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    // Optional query params
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    // Optional filters
    const filter: any = {};
    if (req.query.name) {
      filter.name = { $regex: req.query.name, $options: "i" }; // case-insensitive
    }
    if (req.query.minPrice) {
      filter.price = { ...filter.price, $gte: Number(req.query.minPrice) };
    }
    if (req.query.maxPrice) {
      filter.price = { ...filter.price, $lte: Number(req.query.maxPrice) };
    }

    // Sorting
    let sort: any = {};
    if (req.query.sortBy && req.query.order) {
      const order = req.query.order === "desc" ? -1 : 1;
      sort[req.query.sortBy as string] = order;
    } else {
      sort = { createdAt: -1 }; // default: newest first
    }

    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(filter);

    res.status(200).json({
      message: "Products retrieved successfully",
      total,
      page,
      limit,
      products,
    });
  } catch (err) {
    logger.error("Error fetching products", err);
    res.status(500).json({
      code: "ServerError",
      message: "Internal Server Error",
      error: err,
    });
  }
};
