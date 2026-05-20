import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { AdminTokenGuard } from '../common/admin-token.guard';
import { PreshootService } from './preshoot.service';

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'video/mp4',
];

@Controller('preshoot')
export class PreshootController {
  constructor(private readonly preshootService: PreshootService) {}

  @Post('upload')
  @UseGuards(AdminTokenGuard)
  @UseInterceptors(
    FilesInterceptor('files', 20, {
      storage: memoryStorage(),
      limits: { fileSize: MAX_FILE_SIZE },
      fileFilter: (_req, file, cb) => {
        if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
          return cb(
            new BadRequestException(
              'Only jpg, png, webp, and mp4 files are allowed.',
            ),
            false,
          );
        }
        return cb(null, true);
      },
    }),
  )
  async upload(@UploadedFiles() files: Express.Multer.File[]) {
    if (!files?.length) {
      throw new BadRequestException('At least one file is required.');
    }

    return this.preshootService.upload(files);
  }

  @Get()
  async getAll() {
    return this.preshootService.getAll();
  }

  @Delete(':id')
  @UseGuards(AdminTokenGuard)
  async delete(@Param('id') id: string) {
    await this.preshootService.delete(id);
    return { success: true };
  }
}
