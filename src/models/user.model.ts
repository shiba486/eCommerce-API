// node module
import mongoose from "mongoose";
import bcrypt from "bcrypt"

// custom module
import { IUser } from "@/types/user.type";

const userSchema = new mongoose.Schema<IUser>({
    firstName:{
        type:String,
        required:[true,"firstName is required"],
    },
    lastName:{
        type:String,
        required:[true,"lastName is required"],
    },
    username:{
        type:String,
        required:[true,"username is required"],
        trim:true,
        unique:true,
        index:true,
        lowercase:true
    },
    email:{
        type:String,
        required:[true,"email is required"],
        trim:true,
        unique:true,
        index:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"password is required"],
        trim:true,
    },
    avatar:{
        type:String,
        required:[true,"avatar is required"]
    },
    role:{
        type: String,
        enum: ["admin", "user"], 
        default: "user",
    },

},{timestamps:true,versionKey:false})


userSchema.pre("save", async function (next) {
 
  // only hash if password is new or modified
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err: any) {
    next(err);
  }
});


export const User = mongoose.model<IUser>("User",userSchema);