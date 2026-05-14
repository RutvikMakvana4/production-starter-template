import authService from "./auth.service";
import { Request, Response } from "express";

class authController {
  /**
   * @description: Registration
   * @param req
   * @param res
   * @returns
   */
  async register(req: Request, res: Response) {
    const data = await authService.register(req.body);
    return res.send(data);
  }
}

export default new authController();
