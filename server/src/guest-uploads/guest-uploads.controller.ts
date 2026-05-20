import { Controller, Delete, Get, Param, UseGuards } from '@nestjs/common';
import { AdminTokenGuard } from '../common/admin-token.guard';
import { GuestUploadsService } from './guest-uploads.service';

@Controller('guest-uploads')
@UseGuards(AdminTokenGuard)
export class GuestUploadsController {
  constructor(private readonly guestUploadsService: GuestUploadsService) {}

  @Get()
  async getAll() {
    return this.guestUploadsService.getAll();
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.guestUploadsService.delete(id);
    return { success: true };
  }
}
