import { MulterOptions } from "@nestjs/platform-express/multer/interfaces/multer-options.interface";
import { memoryStorage } from "multer";

export const multerConfig: MulterOptions = {
  storage: memoryStorage(), // store file buffer in memory
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, callback) => {
    if (file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
      callback(null, true);
    } else {
      callback(new Error("Only image files allowed"), false);
    }
  },
};
