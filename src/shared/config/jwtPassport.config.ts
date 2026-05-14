import passport from "passport";
import {
  ExtractJwt,
  Strategy,
  StrategyOptions,
  VerifiedCallback,
} from "passport-jwt";

import prisma from "../libs/prismaClient";

interface JwtPayload {
  userId: string;
  email: string;
  iat?: number;
  exp?: number;
}

const options: StrategyOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET!,
};

passport.use(
  "jwt",
  new Strategy(
    options,
    async (payload: JwtPayload, done: VerifiedCallback): Promise<void> => {
      try {
        if (!payload?.userId) {
          return done(null, false);
        }

        const user = await prisma.user.findUnique({
          where: {
            id: payload.userId,
          },
        });

        if (!user) {
          return done(null, false);
        }

        return done(null, user);
      } catch (error) {
        return done(error as Error, false);
      }
    },
  ),
);

export default passport;
