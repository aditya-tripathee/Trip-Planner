import type { CookieOptions, Request, Response } from "express";
import { auth } from "../config/firebase.js";
import prisma from "../config/prisma.js";

interface GoogleAuthBody {
    firebaseToken: string;
}

const SESSION_EXPIRES_IN_MS = 1000 * 60 * 60 * 24 * 7;

const cookieOptions: CookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: SESSION_EXPIRES_IN_MS,
};

export const googleAuth = async (req: Request<{}, {}, Partial<GoogleAuthBody>>, res: Response) => {
    try {
        const { firebaseToken } = req.body;
        if (!firebaseToken || typeof firebaseToken !== "string") {
            return res.status(400).json({ message: "Firebase token missing" });
        }

        let decodedToken;
        try {
            decodedToken = await auth.verifyIdToken(firebaseToken);
        } catch {
            return res.status(401).json({ message: "Invalid or expired Firebase token" });
        }

        const { email, name, picture, email_verified, uid: firebaseId } = decodedToken;
        if (!email || !email_verified) {
            return res.status(401).json({ message: "Verified email is required" });
        }

        const user = await prisma.user.upsert({
            where: {
                email,
            },
            update: {
                email,
                firebaseUid: firebaseId,
                name: name ?? null,
                photoUrl: picture ?? null,
            },
            create: {
                email,
                firebaseUid: firebaseId,
                name: name ?? null,
                photoUrl: picture ?? null,
            },
        });

        const sessionCookie = await auth.createSessionCookie(firebaseToken, {
            expiresIn: SESSION_EXPIRES_IN_MS,
        });

        res.cookie("token", sessionCookie, cookieOptions);

        return res.status(200).json({
            message: "Authentication successful",
            user,
        });
    } catch (error) {
        console.error("Google auth error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


export const getCurrentUser = async (req: Request, res: Response) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        return res.status(200).json({ user: user });
    } catch (error) {
        console.error("Get current user error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const logout = async (req: Request, res: Response) => {
    try {
        const sessionCookie = req.cookies?.token;
        if (!sessionCookie) {
            return res.status(400).json({ message: "Token not found" });
        }
        const { maxAge: _maxAge, ...clearCookieOptions } = cookieOptions;
        res.clearCookie("token", clearCookieOptions);
        return res.status(200).json({ message: "Logout successfully" });
    } catch (error) {
        console.log("Logout error: ", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


