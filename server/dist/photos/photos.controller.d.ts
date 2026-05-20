import { UploadPhotoDto } from './dto/upload-photo.dto';
import { PhotosService } from './photos.service';
export declare class PhotosController {
    private readonly photosService;
    constructor(photosService: PhotosService);
    uploadPhoto(file: Express.Multer.File | undefined, dto: UploadPhotoDto): Promise<import("./schemas/photo.schema").Photo>;
    getVisiblePhotos(): Promise<import("./schemas/photo.schema").Photo[]>;
    getAllPhotos(): Promise<import("./schemas/photo.schema").Photo[]>;
    reportPhoto(id: string): Promise<import("./schemas/photo.schema").Photo>;
    hidePhoto(id: string): Promise<import("./schemas/photo.schema").Photo>;
    unhidePhoto(id: string): Promise<import("./schemas/photo.schema").Photo>;
    deletePhoto(id: string): Promise<{
        success: boolean;
    }>;
}
