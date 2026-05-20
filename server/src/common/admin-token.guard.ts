import { CanActivate, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AdminTokenGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: import('@nestjs/common').ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = request.headers['x-admin-token'] as string | undefined;
    const expected = this.configService.get<string>('ADMIN_API_TOKEN');

    if (!expected || token !== expected) {
      throw new UnauthorizedException('Invalid admin token.');
    }

    return true;
  }
}
