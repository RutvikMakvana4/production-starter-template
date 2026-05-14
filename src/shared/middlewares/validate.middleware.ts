import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

interface ValidationSchemas {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}

/**
 * Formats Zod errors into a clean, consistent API shape.
 * Each field error includes the path and human-readable message.
 */
function formatZodError(error: ZodError) {
  return error.issues.map((e) => ({
    field: e.path.join(".") || "unknown",
    message: e.message,
    code: e.code,
  }));
}

/**
 * Production-grade validation middleware factory.
 * Validates body, query, and params against Zod schemas.
 * Attaches parsed (type-safe) data to req.validated.
 *
 * @example
 * router.post('/users', validate({ body: createUserSchema }), createUser);
 */
export function validate(schemas: ValidationSchemas) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const errors: Record<string, ReturnType<typeof formatZodError>> = {};

    // Initialize req.validated with raw values as fallback
    req.validated = {
      body: req.body,
      query: req.query,
      params: req.params,
    };

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        errors.body = formatZodError(result.error);
      } else {
        req.validated.body = result.data; // trimmed, coerced, type-safe
      }
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        errors.query = formatZodError(result.error);
      } else {
        req.validated.query = result.data;
      }
    }

    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        errors.params = formatZodError(result.error);
      } else {
        req.validated.params = result.data;
      }
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
      return;
    }

    next();
  };
}
