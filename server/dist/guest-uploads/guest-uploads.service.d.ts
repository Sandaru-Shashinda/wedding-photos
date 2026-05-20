import { Model } from 'mongoose';
import { UploadService } from '../upload/upload.service';
import { Photo, PhotoDocument } from '../photos/schemas/photo.schema';
export declare class GuestUploadsService {
    private photoModel;
    private readonly uploadService;
    constructor(photoModel: Model<PhotoDocument>, uploadService: UploadService);
    getAll(): Promise<Photo[]>;
    delete(id: string): Promise<void>;
}
