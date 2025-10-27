import dotenv from "dotenv"

dotenv.config({path:"./.env"})

const _config={
  PORT: process.env.PORT,
  NODE_ENV:process.env.NODE_ENV,
  LOG_LEVEL: process.env.LOG_LEVEL,

  DB_URI: process.env.DATABASE_URI,
  FRONTEND_URL: process.env.FRONTEND_URL,

  WHITE_LIST_ADMIN_MAIL:['abc123@gmail.com'],

  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,

  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRY: process.env.ACCESS_TOKEN_EXPIRY,

  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  REFRESH_TOKEN_EXPIRY: process.env.REFRESH_TOKEN_EXPIRY,

  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: process.env.SMTP_PORT,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS: process.env.SMTP_PASS,
}

 export const config = Object.freeze(_config);

