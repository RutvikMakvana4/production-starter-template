import authController from "./auth.controller";
import { Router } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";

const routes = Router();

routes.post("/register", catchAsync(authController.register));

export default routes;
