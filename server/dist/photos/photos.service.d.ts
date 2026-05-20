import { Model } from 'mongoose';
import { UploadService } from '../upload/upload.service';
import { UploadPhotoDto } from './dto/upload-photo.dto';
import { Photo, PhotoDocument } from './schemas/photo.schema';
export declare class PhotosService {
    private photoModel;
    private readonly uploadService;
    constructor(photoModel: Model<PhotoDocument>, uploadService: UploadService);
    uploadPhoto(file: Express.Multer.File, dto: UploadPhotoDto): Promise<Photo>;
    getVisiblePhotos(): Promise<Photo[]>;
    getAllPhotos(): Promise<Photo[]>;
    reportPhoto(id: string): Promise<Photo>;
    hidePhoto(id: string): Promise<Photo>;
    unhidePhoto(id: string): Promise<Photo>;
    deletePhoto(id: string): Promise<void>;
}
