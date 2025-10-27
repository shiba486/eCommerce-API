// src/controllers/auth/logout.ts
import type { Request, Response } from "express";
import { Token } from "@/models/token.model";
import { logger } from "@/lib/winston";

// Extend Express Request type for userId (from auth middleware)
interface AuthRequest extends Request {
  userId?: string;
}

export const logout = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        code: "AuthenticationError",
        message: "Unauthorized: No user ID found",
      });
      return;
    }

    // 1. Delete refresh token from DB
    await Token.deleteMany({ userId: req.userId });

    // 2. Clear refresh token cookie
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    // 3. Respond success
    res.status(200).json({
      message: "Logged out successfully",
    });

    logger.info(`User ${req.userId} logged out successfully`);
  } catch (err) {
    res.status(500).json({
      code: "ServerError",
      message: "Internal Server Error",
      error: err,
    });
    logger.error("Error during logout", err);
  }
};
