// node module
import type { Response,Request } from "express";

//custom module
import type { UserData } from "@/types/user.type";
import { logger } from "@/lib/winston";
import {config} from "@/config";
import { genFirstName, genLastName, genUsername } from "@/helpers";
import {User} from "@/models/user.model";
import { generateAccessToken, generateRefreshToken } from "@/lib/jwt";
import {Token} from "@/models/token.model";
import { generateDefaultAvatar, uploadOnCloudinary } from "@/helpers/cloudinary";

export const register = async(req:Request,res:Response):Promise<void> =>{
     const {email,password,role} = req.body as UserData;
     
        if(role==="admin" && !config.WHITE_LIST_ADMIN_MAIL.includes(email)){
            res.status(403).json({
                code:"AuthorizationError",
                message:"You can't register as an admin"
            });
            logger.warn(`User with email ${email}tried to register as admin but is not in the whiteList`);
            return;
        }
    try {
      const username = req.body.username ? req.body.username : genUsername();
      const firstName = req.body.firstName ? req.body.firstName : genFirstName();
      const lastName = req.body.lastName ? req.body.lastName : genLastName();

       let avatarUrl: string;

    if (req.file?.path) {
      // If uploaded file exists, upload it to Cloudinary
      avatarUrl = await uploadOnCloudinary(req.file.path);
    } else if (req.body.avatar) {
      // If avatar URL provided directly
      avatarUrl = req.body.avatar;
    } else {
      // Otherwise, generate a default avatar
      const fullName = `${firstName} ${lastName}`;
      avatarUrl = generateDefaultAvatar(fullName);
    }

      const newUser = await User.create({
        firstName,lastName,
        username,
        email,
        password,
        role,
        avatar:avatarUrl
      })

    //   Generate Access Token and refresh Token
    const accessToken = generateAccessToken(newUser._id);
    const refreshToken = generateRefreshToken(newUser._id);

    // store refresh Token in DB
        await Token.create({token:refreshToken,userId:newUser._id})
        logger.info("Refresh Token Created for user")
        res.cookie("refreshToken",refreshToken,{
            httpOnly:true,
            secure:config.NODE_ENV === 'production',
            sameSite:"strict"
        })
        res.status(201).json({
            message:"New user created",
            user:{
              firstName:newUser.firstName,
              lastName:newUser.lastName,
              username:newUser.username,
              email:newUser.email,
              avatarUrl:newUser.avatar,
                role:newUser.role,

            },
            accessToken
        })
    } catch (err) {
        res.status(500).json({
            code:"ServerError",
            message:"Internal Server Error",
            error:err
        })
        logger.error("Error during user registration",err)
    }
}
