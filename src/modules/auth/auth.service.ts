import { AppError } from "../../shared/errors/appError";
import prisma from "../../shared/libs/prismaClient";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { StringValue } from "ms";

class authService {
  private readonly jwtSecret: string;
  private readonly jwtRefreshSecret: string;
  private readonly jwtExpiresIn: string;
  private readonly jwtRefreshExpiresIn: string;
  private readonly bcryptRounds: number;

  constructor() {
    this.jwtSecret = process.env.JWT_SECRET!;
    this.jwtRefreshSecret = process.env.JWT_REFRESH_SECRET!;
    this.jwtExpiresIn = process.env.JWT_EXPIRES_IN! || "15m";
    this.jwtRefreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN! || "7d";
    this.bcryptRounds = Number(process.env.BCRYPT_ROUNDS! || 10);
  }
  /**
   * @description: Registration
   * @param data
   * @returns
   */
  async register(data: any) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new AppError("User already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(data.password, this.bcryptRounds);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
      },
    });

    return this.generateTokens(user.id, user.email);
  }

  /**
   * @description: Generate Access and Refresh Tokens
   * @param userId
   * @param email
   * @returns
   */
  async generateTokens(userId: string, email: string) {
    const payload = { userId, email };

    const accessTokenOptions: SignOptions = {
      expiresIn: this.jwtExpiresIn as StringValue,
    };

    const accessToken = jwt.sign(payload, this.jwtSecret, accessTokenOptions);

    const refreshTokenOptions: SignOptions = {
      expiresIn: this.jwtRefreshExpiresIn as StringValue,
    };

    const refreshToken = jwt.sign(
      payload,
      this.jwtRefreshSecret,
      refreshTokenOptions,
    );

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // Set expiration to 7 days

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId,
        // expiresAt,
      },
    });

    return { accessToken, refreshToken };
  }
}

export default new authService();
