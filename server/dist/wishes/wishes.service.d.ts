import { Model } from 'mongoose';
import { CreateWishDto } from './dto/create-wish.dto';
import { Wish, WishDocument } from './schemas/wish.schema';
export declare class WishesService {
    private wishModel;
    constructor(wishModel: Model<WishDocument>);
    createWish(dto: CreateWishDto): Promise<Wish>;
    getWishes(): Promise<Wish[]>;
    deleteWish(id: string): Promise<void>;
}
