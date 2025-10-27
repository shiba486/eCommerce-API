import { NextFunction, Request, Response } from "express";
import { unAuthorizedException, ErrorCode, forbiddenException } from "@/exceptions";
import jwt, { JwtPayload } from "jsonwebtoken";
import { config } from "@/config";
import { User } from "@/models/user.model";

// Extend Express Request type to include userId
interface AuthRequest extends Request {
  userId?: string;
}
// auth middleware
export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // 1. Extract token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(
        new unAuthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED)
      );
    }

    const token = authHeader.split(" ")[1]; // get the token part

    // 2. Verify token
    const payload = jwt.verify(
      token,
      config.ACCESS_TOKEN_SECRET as string
    ) as JwtPayload; // payload will have user info

    // 3. Get user from payload
    const userId = payload?.userId || payload?.id || payload?.sub;
    if (!userId) {
      return next(
        new unAuthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED)
      );
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return next(
        new unAuthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED)
      );
    }

    // 4. Attach userId to request for later use
    req.userId = user._id.toString();

    // 5. Proceed to next middleware/controller
    next();
  } catch (error) {
    return next(
      new unAuthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED)
    );
  }
};



//admin middleware


// Extend Express Request to include userRole
interface AuthRequest extends Request {
  userRole?: string;
}

export const adminMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.userRole || req.userRole !== "admin") {
      return next(
        new forbiddenException(
          "Access denied. Admins only.",
          ErrorCode.FORBIDDEN
        )
      );
    }

    // Proceed if user is admin
    next();
  } catch (error) {
    return next(
      new forbiddenException(
        "Access denied. Admins only.",
        ErrorCode.FORBIDDEN
      )
    );
  }
};

