import { Injectable, BadRequestException } from "@nestjs/common";
import { Inject } from "@nestjs/common";
import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import * as streamifier from "streamifier";

@Injectable()
export class CloudinaryService {
  constructor(
    @Inject("CLOUDINARY") private cloudinaryClient: typeof cloudinary
  ) { }

  async uploadSingle(file: Express.Multer.File): Promise<UploadApiResponse> {
    if (!file) {
      throw new BadRequestException("No file provided");
    }

    return new Promise((resolve, reject) => {
      const uploadStream = this.cloudinaryClient.uploader.upload_stream(
        { folder: "nest-js" },
        (error, result) => {
          if (error) return reject(error);
          if (!result) return reject(new Error("Upload failed: no result returned"));
          resolve(result);
        }
      );

      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });
  }

   async uploadMultiple(
    files: Express.Multer.File[]
  ): Promise<UploadApiResponse[]> {
    if (!files || files.length === 0) return [];

    const uploads = files.map((file) => this.uploadSingle(file));

    return Promise.all(uploads); 
  }
}
