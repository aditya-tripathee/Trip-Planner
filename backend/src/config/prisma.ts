import dotenv from "dotenv";
dotenv.config();
import { PrismaClient } from "../generated/prisma/client.js";
import {PrismaPg} from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;
if(!connectionString){
    throw new Error("DATABASE_URL is not defined");
}
const adapter = new PrismaPg({connectionString});

const prisma = new PrismaClient({adapter});

export default prisma;

export const connectDB = async()=>{
    try {
        await prisma.$connect();
        console.log("Connected to database");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};
