import express, { Express, Request, Response } from "express";
import errorMiddleware from "./shared/middlewares/error.middleware";
import path from "path";
import mainRouter from "./routes";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Welcome to the Express server!");
});

app.get("/health", (_req: Request, res: Response) => {
  return res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use(mainRouter);

app.use("/public", express.static(path.join(__dirname, "../public")));
app.use(errorMiddleware);

export default app;
