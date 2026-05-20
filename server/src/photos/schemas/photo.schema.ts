import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Photo {
  @Prop({ required: true })
  url!: string;

  @Prop()
  publicId?: string;

  @Prop({ default: 'image' })
  fileType!: string;

  @Prop({ required: true, maxlength: 50, trim: true })
  uploadedBy!: string;

  @Prop({ default: false })
  isReported!: boolean;

  @Prop({ default: false })
  isHidden!: boolean;

  @Prop({ default: Date.now })
  createdAt!: Date;
}

export type PhotoDocument = Photo & Document;

export const PhotoSchema = SchemaFactory.createForClass(Photo);
