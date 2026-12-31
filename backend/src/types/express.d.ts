import type { Role } from "../generated/prisma/enums.js";

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                name: string | null;
                photoUrl: string | null;
                role: Role;
                email: string;
                firebaseUid?: string;
            };
        }
    }
}
