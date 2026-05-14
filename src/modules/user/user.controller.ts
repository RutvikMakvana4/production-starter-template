import UserServices from "./user.service";
import { Request, Response } from "express";

class UserController {
  /**
   * @description: User profile
   * @param {*} req
   * @param {*} res
   * @returns
   */
  static async userProfile(req: Request, res: Response) {
    const data = await UserServices.userProfile(req, res);
    return res.status(200).json({
      success: true,
      status: 200,
      message: "User profile retrieved successfully",
      data,
    });
  }
}

export default UserController;
