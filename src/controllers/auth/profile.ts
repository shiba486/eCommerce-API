// src/controllers/auth/profile.ts
import type { Request, Response } from "express";
import { User } from "@/models/user.model";
import { logger } from "@/lib/winston";

// Extend Express Request type for userId (from auth middleware)
interface AuthRequest extends Request {
  userId?: string; // added by your auth middleware
}

export const Profile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        code: "AuthenticationError",
        message: "Unauthorized: No user ID found",
      });
      return;
    }

    const user = await User.findById(req.userId).select(
      "-password" // exclude password
    );

    if (!user) {
      res.status(404).json({
        code: "NotFound",
        message: "User not found",
      });
      return;
    }

    res.status(200).json({
      message: "User profile retrieved successfully",
      user: {
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatar,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({
      code: "ServerError",
      message: "Internal Server Error",
      error: err,
    });
    logger.error("Error fetching user profile", err);
  }
};
