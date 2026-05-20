import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UploadService } from '../upload/upload.service';
import { Photo, PhotoDocument } from '../photos/schemas/photo.schema';

@Injectable()
export class GuestUploadsService {
  constructor(
    @InjectModel(Photo.name) private photoModel: Model<PhotoDocument>,
    private readonly uploadService: UploadService
  ) {}

  async getAll(): Promise<Photo[]> {
    return this.photoModel.find().sort({ createdAt: -1 }).exec();
  }

  async delete(id: string): Promise<void> {
    const photo = await this.photoModel.findByIdAndDelete(id).exec();

    if (!photo) {
      throw new NotFoundException('Upload not found');
    }

    if (photo.publicId) {
      const resourceType = photo.fileType === 'video' ? 'video' : 'image';
      await this.uploadService.deleteFile(photo.publicId, resourceType);
    }
  }
}
