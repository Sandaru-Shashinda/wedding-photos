import { ConfigService } from '@nestjs/config';
export type CloudinaryResourceType = 'image' | 'video';
export interface UploadResult {
    url: string;
    publicId: string;
    resourceType: CloudinaryResourceType;
}
export declare class UploadService {
    private readonly configService;
    constructor(configService: ConfigService);
    uploadFile(buffer: Buffer, filename: string, folder: string, resourceType: CloudinaryResourceType): Promise<UploadResult>;
    deleteFile(publicId: string, resourceType: CloudinaryResourceType): Promise<void>;
}
