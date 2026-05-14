import express from "express";
const routes = express.Router();
import apiRoutes from "./api";

routes.use("/api/v1", apiRoutes);

export default routes;
