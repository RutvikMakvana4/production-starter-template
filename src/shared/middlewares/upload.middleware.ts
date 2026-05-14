import fs from "fs";
import path from "path";
import multer from "multer";
import { Request } from "express";

const storage = (destination: string) =>
  multer.diskStorage({
    destination: (req: Request, file: Express.Multer.File, cb) => {
      fs.mkdirSync(destination, { recursive: true });

      cb(null, destination);
    },

    filename: (req: Request, file: Express.Multer.File, cb) => {
      const ext = path.extname(file.originalname);

      const fileName = `${file.fieldname}-${Date.now()}${ext}`;

      cb(null, fileName);
    },
  });

export const uploadSingle = (fieldName: string, destination: string) => {
  return multer({
    storage: storage(destination),

    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB
    },
  }).single(fieldName);
};

export const uploadMultiple = (
  fieldName: string,
  destination: string,
  maxCount = 5,
) => {
  return multer({
    storage: storage(destination),

    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB
    },
  }).array(fieldName, maxCount);
};
