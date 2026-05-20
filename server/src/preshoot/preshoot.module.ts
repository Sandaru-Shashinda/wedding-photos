import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UploadModule } from '../upload/upload.module';
import { PreshootController } from './preshoot.controller';
import { PreshootService } from './preshoot.service';
import { PreshootItem, PreshootSchema } from './schemas/preshoot.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: PreshootItem.name, schema: PreshootSchema }]),
    UploadModule,
  ],
  controllers: [PreshootController],
  providers: [PreshootService],
})
export class PreshootModule {}
