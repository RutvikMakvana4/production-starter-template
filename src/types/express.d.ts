// src/types/express.d.ts
import { User as PrismaUser } from "@prisma/client";

declare global {
  namespace Express {
    interface User extends PrismaUser {}

    interface Request {
      validated: {
        body: unknown;
        query: unknown;
        params: unknown;
      };

      user?: User;

      file?: Multer.File;
      files?: Multer.File[];
    }
  }
}

export {};
