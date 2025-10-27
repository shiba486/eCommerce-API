// node modules
import express,{Express} from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser"
import cors,{CorsOptions} from "cors"
import compression from "compression"

// custom modules
import { logger } from "@/lib/winston";
import {limiter} from "@/lib/express-rate-limit"
import { config } from "./config";
import { errorMiddleware } from "./middlewares/error.middleware";
import { rootRouter } from "./routes";

const app:Express = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))

// configure CORS options
const corsOptions:CorsOptions = {
    origin(origin,callback){
        if(config.NODE_ENV==="development" || !origin || config.FRONTEND_URL){
            callback(null,true)
        }else{
            // Reject from non-white-listed origin
            callback(new Error(`CORS error: ${origin} is not allowed by CORS`))
        }
    }
}

// Apply Cors Middleware
app.use(cors(corsOptions))

app.use(cookieParser())
app.use(compression({threshold:1024,}),)
app.use(helmet());
app.use(limiter);

app.get("/",(req,res,next)=>{
    res.status(200).json({message:"e-commerce-api",version:"1.0.0",status:"ok"})
})

// root router
app.use("/api/v1",rootRouter)


// use Error Middleware
app.use(errorMiddleware)

export {app};