import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AdminTokenGuard } from '../common/admin-token.guard';
import { CreateWishDto } from './dto/create-wish.dto';
import { WishesService } from './wishes.service';

@Controller('wishes')
export class WishesController {
  constructor(private readonly wishesService: WishesService) {}

  @Post()
  @Throttle({ default: { limit: 8, ttl: 60 } })
  async createWish(@Body() dto: CreateWishDto) {
    return this.wishesService.createWish(dto);
  }

  @Get()
  async getWishes() {
    return this.wishesService.getWishes();
  }

  @Delete(':id')
  @UseGuards(AdminTokenGuard)
  async deleteWish(@Param('id') id: string) {
    await this.wishesService.deleteWish(id);
    return { success: true };
  }
}
