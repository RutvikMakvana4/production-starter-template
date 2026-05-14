import { Request, Response, NextFunction } from "express";
import passport from "passport";
import { User } from "@prisma/client";

const authentication = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  passport.authenticate(
    "jwt",
    { session: false },
    (err: Error | null, user: User | false) => {
      if (err) {
        return next(err);
      }

      if (!user) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });

        return;
      }

      (req as Request).user = user;

      next();
    },
  )(req, res, next);
};

export default authentication;
