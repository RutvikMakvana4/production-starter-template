import { catchAsync } from "../../shared/utils/catchAsync";
import UserController from "./user.controller";
import express from "express";
import authentication from "../../shared/middlewares/auth.middleware";

const routes = express.Router();

routes.get("/profile", authentication, catchAsync(UserController.userProfile));

export default routes;
