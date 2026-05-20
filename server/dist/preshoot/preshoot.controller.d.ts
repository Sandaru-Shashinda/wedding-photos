import { PreshootService } from './preshoot.service';
export declare class PreshootController {
    private readonly preshootService;
    constructor(preshootService: PreshootService);
    upload(files: Express.Multer.File[]): Promise<import("./schemas/preshoot.schema").PreshootItem[]>;
    getAll(): Promise<import("./schemas/preshoot.schema").PreshootItem[]>;
    delete(id: string): Promise<{
        success: boolean;
    }>;
}
