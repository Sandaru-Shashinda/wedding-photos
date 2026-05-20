import { Document } from 'mongoose';
export declare class Wish {
    name: string;
    message: string;
    createdAt: Date;
}
export type WishDocument = Wish & Document;
export declare const WishSchema: import("mongoose").Schema<Wish, import("mongoose").Model<Wish, any, any, any, any, any, Wish>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Wish, Document<unknown, {}, Wish, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Wish & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Wish, Document<unknown, {}, Wish, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Wish & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    message?: import("mongoose").SchemaDefinitionProperty<string, Wish, Document<unknown, {}, Wish, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Wish & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, Wish, Document<unknown, {}, Wish, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Wish & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Wish>;
