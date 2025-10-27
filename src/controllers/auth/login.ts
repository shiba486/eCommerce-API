// node module

import type { Request, Response } from "express";
import bcrypt from "bcrypt";

// custom module
import { User } from "@/models/user.model";
import { Token } from "@/models/token.model";
import { generateAccessToken, generateRefreshToken } from "@/lib/jwt";
import { config } from "@/config";
import { logger } from "@/lib/winston";
import type { UserData } from "@/types/user.type";

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body as Pick<UserData, "email" | "password">;

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      res.status(401).json({
        code: "AuthenticationError",
        message: "Invalid email or password",
      });
      logger.warn(`Login failed for email ${email}: user not found`);
      return;
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({
        code: "AuthenticationError",
        message: "Invalid email or password",
      });
      logger.warn(`Login failed for email ${email}: wrong password`);
      return;
    }

    // Generate tokens
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // Store refresh token in DB
    await Token.create({ token: refreshToken, userId: user._id });
    logger.info(`Refresh token created for user ${email}`);

    // Set refresh token as cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: config.NODE_ENV === "production",
      sameSite: "strict",
    });

    // Send response
    res.status(200).json({
      message: "Login successful",
      user: {
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatar,
        role: user.role,
      },
      accessToken,
    });
  } catch (err) {
    res.status(500).json({
      code: "ServerError",
      message: "Internal Server Error",
      error: err,
    });
    logger.error("Error during user login", err);
  }
};
