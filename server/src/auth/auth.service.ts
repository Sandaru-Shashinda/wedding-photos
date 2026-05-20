import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';

const ADMIN_USERNAME = 'Sam&Ashi';
const ADMIN_PASSWORD = 'SamAshi26521';

@Injectable()
export class AuthService {
  validateLogin(payload: LoginDto): { success: true } {
    if (payload.username !== ADMIN_USERNAME || payload.password !== ADMIN_PASSWORD) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return { success: true };
  }
}
