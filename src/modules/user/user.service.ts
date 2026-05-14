import { AppError } from "../../shared/errors/appError";
import prisma from "../../shared/libs/prismaClient";
import { Request, Response } from "express";

class UserServices {
  /**
   * @description: User profile
   * @param {*} req
   * @param {*} res
   */
  static async userProfile(req: Request, res: Response) {
    const user = await prisma.user.findUnique({
      where: {
        id: req.user!.id,
      },
    });

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return user;
  }
}

export default UserServices;
