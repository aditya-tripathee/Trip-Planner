import type { NextFunction, Request, Response } from "express";
import { auth } from "../config/firebase.js";
import prisma from "../config/prisma.js";



export const isAuth = async (req: Request, res: Response, next: NextFunction) => {
    const sessionCookie = req.cookies?.token;
    if (!sessionCookie) {
        return res.status(401).json({ message: "Unauthorized" });
    };
    let firebaseUid: string;
    try {
        const decodeToken = await auth.verifySessionCookie(sessionCookie, true);
        firebaseUid = decodeToken.uid;
        
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try {
        const user = await prisma.user.findUnique({
            where:{
                firebaseUid: firebaseUid
            },
            select:{
                id:true,
                name:true,
                email:true,
                role:true,
                photoUrl:true
            }
        });
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        req.user = user;
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal server error"});
    }
}