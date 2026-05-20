import { Document } from 'mongoose';
export declare class PreshootItem {
    fileUrl: string;
    publicId: string;
    fileType: string;
    createdAt: Date;
}
export type PreshootDocument = PreshootItem & Document;
export declare const PreshootSchema: import("mongoose").Schema<PreshootItem, import("mongoose").Model<PreshootItem, any, any, any, any, any, PreshootItem>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PreshootItem, Document<unknown, {}, PreshootItem, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<PreshootItem & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    fileUrl?: import("mongoose").SchemaDefinitionProperty<string, PreshootItem, Document<unknown, {}, PreshootItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PreshootItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    publicId?: import("mongoose").SchemaDefinitionProperty<string, PreshootItem, Document<unknown, {}, PreshootItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PreshootItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    fileType?: import("mongoose").SchemaDefinitionProperty<string, PreshootItem, Document<unknown, {}, PreshootItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PreshootItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, PreshootItem, Document<unknown, {}, PreshootItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<PreshootItem & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, PreshootItem>;
