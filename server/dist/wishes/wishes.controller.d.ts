import { CreateWishDto } from './dto/create-wish.dto';
import { WishesService } from './wishes.service';
export declare class WishesController {
    private readonly wishesService;
    constructor(wishesService: WishesService);
    createWish(dto: CreateWishDto): Promise<import("./schemas/wish.schema").Wish>;
    getWishes(): Promise<import("./schemas/wish.schema").Wish[]>;
    deleteWish(id: string): Promise<{
        success: boolean;
    }>;
}
