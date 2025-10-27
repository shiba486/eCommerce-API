import jwt, { SignOptions } from "jsonwebtoken";
import { StringValue } from "ms"; 
import {config} from "@/config";
import { Types } from "mongoose";

export const generateAccessToken = (userId: Types.ObjectId): string => {
  const payload = { userId: userId.toString() };
  const secret = config.ACCESS_TOKEN_SECRET as string;

  const options: SignOptions = {
    expiresIn: config.ACCESS_TOKEN_EXPIRY as StringValue, 
    subject: "accessApi",
  };

  return jwt.sign(payload, secret, options);
};
export const generateRefreshToken = (userId: Types.ObjectId): string => {
  const payload = { userId: userId.toString() };
  const secret = config.REFRESH_TOKEN_SECRET as string;

  const options: SignOptions = {
    expiresIn: config.REFRESH_TOKEN_EXPIRY as StringValue, 
    subject: "refreshToken",
  };

  return jwt.sign(payload, secret, options);
};
