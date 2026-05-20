import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Throttle } from '@nestjs/throttler';
import { memoryStorage } from 'multer';
import { AdminTokenGuard } from '../common/admin-token.guard';
import { UploadPhotoDto } from './dto/upload-photo.dto';
import { PhotosService } from './photos.service';

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'video/mp4',
];

@Controller('photos')
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}

  @Post('upload')
  @Throttle({ default: { limit: 5, ttl: 60 } })
  @UseInterceptors(
    FileInterceptor('image', {
      storage: memoryStorage(),
      limits: { fileSize: MAX_FILE_SIZE },
      fileFilter: (_req, file, cb) => {
        if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
          return cb(
            new BadRequestException(
              'Only jpg, png, and webp images are allowed.',
            ),
            false,
          );
        }
        return cb(null, true);
      },
    }),
  )
  async uploadPhoto(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body() dto: UploadPhotoDto,
  ) {
    if (!file) {
      throw new BadRequestException('Image file is required.');
    }

    return this.photosService.uploadPhoto(file, dto);
  }

  @Get()
  async getVisiblePhotos() {
    return this.photosService.getVisiblePhotos();
  }

  @Get('all')
  @UseGuards(AdminTokenGuard)
  async getAllPhotos() {
    return this.photosService.getAllPhotos();
  }

  @Patch(':id/report')
  @Throttle({ default: { limit: 10, ttl: 60 } })
  async reportPhoto(@Param('id') id: string) {
    return this.photosService.reportPhoto(id);
  }

  @Patch(':id/hide')
  @UseGuards(AdminTokenGuard)
  async hidePhoto(@Param('id') id: string) {
    return this.photosService.hidePhoto(id);
  }

  @Patch(':id/unhide')
  @UseGuards(AdminTokenGuard)
  async unhidePhoto(@Param('id') id: string) {
    return this.photosService.unhidePhoto(id);
  }

  @Delete(':id')
  @UseGuards(AdminTokenGuard)
  async deletePhoto(@Param('id') id: string) {
    await this.photosService.deletePhoto(id);
    return { success: true };
  }
}
