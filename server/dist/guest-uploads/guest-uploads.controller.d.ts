import { GuestUploadsService } from './guest-uploads.service';
export declare class GuestUploadsController {
    private readonly guestUploadsService;
    constructor(guestUploadsService: GuestUploadsService);
    getAll(): Promise<import("../photos/schemas/photo.schema").Photo[]>;
    delete(id: string): Promise<{
        success: boolean;
    }>;
}
