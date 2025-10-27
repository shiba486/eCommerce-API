import {Schema,model} from "mongoose";
import { IToken } from "@/types/token.type";

const tokenSchema = new Schema<IToken>({
    token:{
        type:String,
        required:true
    },
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
})

export const Token = model<IToken>("Token",tokenSchema);