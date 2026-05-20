import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';

export type CloudinaryResourceType = 'image' | 'video';

export interface UploadResult {
  url: string;
  publicId: string;
  resourceType: CloudinaryResourceType;
}

@Injectable()
export class UploadService {
  constructor(private readonly configService: ConfigService) {
    const cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
    const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.configService.get<string>('CLOUDINARY_API_SECRET');

    if (!cloudName || !apiKey || !apiSecret) {
      throw new Error('Cloudinary credentials are required.');
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });
  }

  async uploadFile(
    buffer: Buffer,
    filename: string,
    folder: string,
    resourceType: CloudinaryResourceType
  ): Promise<UploadResult> {
    return new Promise((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: resourceType,
          public_id: filename,
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        },
        (error, result) => {
          if (error || !result?.secure_url || !result.public_id) {
            reject(new Error('Cloudinary upload failed.'));
            return;
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            resourceType,
          });
        }
      );

      upload.end(buffer);
    });
  }

  async deleteFile(publicId: string, resourceType: CloudinaryResourceType): Promise<void> {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  }
}
