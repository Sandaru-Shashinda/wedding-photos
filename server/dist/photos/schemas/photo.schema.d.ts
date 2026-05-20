import { Document } from 'mongoose';
export declare class Photo {
    url: string;
    publicId?: string;
    fileType: string;
    uploadedBy: string;
    isReported: boolean;
    isHidden: boolean;
    createdAt: Date;
}
export type PhotoDocument = Photo & Document;
export declare const PhotoSchema: import("mongoose").Schema<Photo, import("mongoose").Model<Photo, any, any, any, any, any, Photo>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Photo, Document<unknown, {}, Photo, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Photo & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    url?: import("mongoose").SchemaDefinitionProperty<string, Photo, Document<unknown, {}, Photo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Photo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    publicId?: import("mongoose").SchemaDefinitionProperty<string | undefined, Photo, Document<unknown, {}, Photo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Photo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    fileType?: import("mongoose").SchemaDefinitionProperty<string, Photo, Document<unknown, {}, Photo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Photo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    uploadedBy?: import("mongoose").SchemaDefinitionProperty<string, Photo, Document<unknown, {}, Photo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Photo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isReported?: import("mongoose").SchemaDefinitionProperty<boolean, Photo, Document<unknown, {}, Photo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Photo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isHidden?: import("mongoose").SchemaDefinitionProperty<boolean, Photo, Document<unknown, {}, Photo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Photo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, Photo, Document<unknown, {}, Photo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Photo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Photo>;
