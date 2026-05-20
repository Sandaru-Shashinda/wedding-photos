import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WishesController } from './wishes.controller';
import { WishesService } from './wishes.service';
import { Wish, WishSchema } from './schemas/wish.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Wish.name, schema: WishSchema }])],
  controllers: [WishesController],
  providers: [WishesService],
})
export class WishesModule {}
