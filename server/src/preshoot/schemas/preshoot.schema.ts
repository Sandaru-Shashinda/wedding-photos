import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class PreshootItem {
  @Prop({ required: true })
  fileUrl!: string;

  @Prop({ required: true })
  publicId!: string;

  @Prop({ required: true })
  fileType!: string;

  @Prop({ default: Date.now })
  createdAt!: Date;
}

export type PreshootDocument = PreshootItem & Document;

export const PreshootSchema = SchemaFactory.createForClass(PreshootItem);
