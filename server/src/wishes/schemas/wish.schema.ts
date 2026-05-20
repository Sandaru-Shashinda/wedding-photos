import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Wish {
  @Prop({ required: true, maxlength: 50, trim: true })
  name!: string;

  @Prop({ required: true, maxlength: 300, trim: true })
  message!: string;

  @Prop({ default: Date.now })
  createdAt!: Date;
}

export type WishDocument = Wish & Document;

export const WishSchema = SchemaFactory.createForClass(Wish);
