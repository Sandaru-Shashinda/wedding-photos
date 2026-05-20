import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UploadModule } from '../upload/upload.module';
import { Photo, PhotoSchema } from '../photos/schemas/photo.schema';
import { GuestUploadsController } from './guest-uploads.controller';
import { GuestUploadsService } from './guest-uploads.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Photo.name, schema: PhotoSchema }]),
    UploadModule,
  ],
  controllers: [GuestUploadsController],
  providers: [GuestUploadsService],
})
export class GuestUploadsModule {}
