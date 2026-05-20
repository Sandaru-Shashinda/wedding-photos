import { CanActivate } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class AdminTokenGuard implements CanActivate {
    private readonly configService;
    constructor(configService: ConfigService);
    canActivate(context: import('@nestjs/common').ExecutionContext): boolean;
}
