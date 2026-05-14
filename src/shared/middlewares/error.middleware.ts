import { Request, Response, NextFunction } from "express";

const errorMiddleware = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong";

  // Prisma errors handling
  if (err.code === "P2002") {
    statusCode = 400;
    message = "Duplicate field value";
  }

  // Development vs Production
  if (process.env.NODE_ENV === "development") {
    return res.status(statusCode).json({
      success: false,
      message,
      stack: err.stack,
      error: err,
    });
  }

  // Production response
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;
