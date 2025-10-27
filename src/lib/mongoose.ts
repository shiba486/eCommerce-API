
// Node module 
import mongoose from "mongoose";

// Custom module
import {config} from "@/config";
import { logger } from "./winston";

// Types
import type { ConnectOptions } from "mongoose";

// ClientOptions
const clientOptions : ConnectOptions ={
    dbName:"ecommerce-db",
    appName:"e-commerce-API",
    serverApi:{
        version:"1",
        strict:true,
        deprecationErrors:true
    }
}


export const connectToDatabase = async():Promise<void>=>{
    if(!config.DB_URI){
        throw new Error(`Mongodb URI is not defined in the configuration.`)
    }
    try {
        await mongoose.connect(config.DB_URI,clientOptions);
        logger.info("Connected to the database successfully.",{
            uri:config.DB_URI,
            Options:clientOptions
        })
    } catch (error) {
        if(error instanceof Error){
            throw error;
        }
        logger.error("Error connecting to the database",error)
    }
}


export const disconnectFromDatabase = async():Promise<void>=>{
    try {
        
    } catch (error) {
        if(error instanceof Error){
            throw new Error(error.message)
        }
        logger.warn("Error disconnecting from the database",error)
    }
}