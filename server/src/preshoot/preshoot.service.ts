import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UploadService } from '../upload/upload.service';
import { PreshootItem, PreshootDocument } from './schemas/preshoot.schema';

@Injectable()
export class PreshootService {
  constructor(
    @InjectModel(PreshootItem.name) private preshootModel: Model<PreshootDocument>,
    private readonly uploadService: UploadService
  ) {}

  async upload(files: Express.Multer.File[]): Promise<PreshootItem[]> {
    const uploads = await Promise.all(
      files.map(async (file) => {
        const resourceType = file.mimetype.startsWith('video/') ? 'video' : 'image';
        const upload = await this.uploadService.uploadFile(
          file.buffer,
          `preshoot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          'samashi-wedding/preshoot',
          resourceType
        );

        const item = new this.preshootModel({
          fileUrl: upload.url,
          publicId: upload.publicId,
          fileType: resourceType,
        });

        return item.save();
      })
    );

    return uploads;
  }

  async getAll(): Promise<PreshootItem[]> {
    return this.preshootModel.find().sort({ createdAt: -1 }).exec();
  }

  async delete(id: string): Promise<void> {
    const item = await this.preshootModel.findByIdAndDelete(id).exec();

    if (!item) {
      throw new NotFoundException('Preshoot item not found');
    }

    await this.uploadService.deleteFile(item.publicId, item.fileType === 'video' ? 'video' : 'image');
  }
}
