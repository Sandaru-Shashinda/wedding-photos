import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { sanitizeText } from '../common/sanitize';
import { CreateWishDto } from './dto/create-wish.dto';
import { Wish, WishDocument } from './schemas/wish.schema';

@Injectable()
export class WishesService {
  constructor(@InjectModel(Wish.name) private wishModel: Model<WishDocument>) {}

  async createWish(dto: CreateWishDto): Promise<Wish> {
    const wish = new this.wishModel({
      name: sanitizeText(dto.name),
      message: sanitizeText(dto.message),
    });
    return wish.save();
  }

  async getWishes(): Promise<Wish[]> {
    return this.wishModel.find().sort({ createdAt: -1 }).exec();
  }

  async deleteWish(id: string): Promise<void> {
    const deleted = await this.wishModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException('Wish not found');
    }
  }
}
