import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { sanitizeText } from '../common/sanitize';
import { UploadService } from '../upload/upload.service';
import { UploadPhotoDto } from './dto/upload-photo.dto';
import { Photo, PhotoDocument } from './schemas/photo.schema';

@Injectable()
export class PhotosService {
  constructor(
    @InjectModel(Photo.name) private photoModel: Model<PhotoDocument>,
    private readonly uploadService: UploadService
  ) {}

  async uploadPhoto(file: Express.Multer.File, dto: UploadPhotoDto): Promise<Photo> {
    const resourceType = file.mimetype.startsWith('video/') ? 'video' : 'image';
    const upload = await this.uploadService.uploadFile(
      file.buffer,
      `guest-${Date.now()}`,
      'guest_uploads',
      resourceType
    );

    const photo = new this.photoModel({
      url: upload.url,
      publicId: upload.publicId,
      fileType: resourceType,
      uploadedBy: sanitizeText(dto.uploadedBy),
      isReported: false,
      isHidden: false,
    });

    return photo.save();
  }

  async getVisiblePhotos(): Promise<Photo[]> {
    return this.photoModel.find({ isHidden: false }).sort({ createdAt: -1 }).exec();
  }

  async getAllPhotos(): Promise<Photo[]> {
    return this.photoModel.find().sort({ createdAt: -1 }).exec();
  }

  async reportPhoto(id: string): Promise<Photo> {
    const photo = await this.photoModel
      .findByIdAndUpdate(id, { isReported: true }, { new: true })
      .exec();

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    return photo;
  }

  async hidePhoto(id: string): Promise<Photo> {
    const photo = await this.photoModel
      .findByIdAndUpdate(id, { isHidden: true }, { new: true })
      .exec();

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    return photo;
  }

  async unhidePhoto(id: string): Promise<Photo> {
    const photo = await this.photoModel
      .findByIdAndUpdate(id, { isHidden: false }, { new: true })
      .exec();

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    return photo;
  }

  async deletePhoto(id: string): Promise<void> {
    const photo = await this.photoModel.findByIdAndDelete(id).exec();

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    if (photo.publicId) {
      const resourceType = photo.fileType === 'video' ? 'video' : 'image';
      await this.uploadService.deleteFile(photo.publicId, resourceType);
    }
  }
}
