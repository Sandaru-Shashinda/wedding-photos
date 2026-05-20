import { Model } from 'mongoose';
import { UploadService } from '../upload/upload.service';
import { PreshootItem, PreshootDocument } from './schemas/preshoot.schema';
export declare class PreshootService {
    private preshootModel;
    private readonly uploadService;
    constructor(preshootModel: Model<PreshootDocument>, uploadService: UploadService);
    upload(files: Express.Multer.File[]): Promise<PreshootItem[]>;
    getAll(): Promise<PreshootItem[]>;
    delete(id: string): Promise<void>;
}
