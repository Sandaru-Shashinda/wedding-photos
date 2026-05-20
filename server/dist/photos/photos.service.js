"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhotosService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sanitize_1 = require("../common/sanitize");
const upload_service_1 = require("../upload/upload.service");
const photo_schema_1 = require("./schemas/photo.schema");
let PhotosService = class PhotosService {
    photoModel;
    uploadService;
    constructor(photoModel, uploadService) {
        this.photoModel = photoModel;
        this.uploadService = uploadService;
    }
    async uploadPhoto(file, dto) {
        const resourceType = file.mimetype.startsWith('video/') ? 'video' : 'image';
        const upload = await this.uploadService.uploadFile(file.buffer, `guest-${Date.now()}`, 'guest_uploads', resourceType);
        const photo = new this.photoModel({
            url: upload.url,
            publicId: upload.publicId,
            fileType: resourceType,
            uploadedBy: (0, sanitize_1.sanitizeText)(dto.uploadedBy),
            isReported: false,
            isHidden: false,
        });
        return photo.save();
    }
    async getVisiblePhotos() {
        return this.photoModel.find({ isHidden: false }).sort({ createdAt: -1 }).exec();
    }
    async getAllPhotos() {
        return this.photoModel.find().sort({ createdAt: -1 }).exec();
    }
    async reportPhoto(id) {
        const photo = await this.photoModel
            .findByIdAndUpdate(id, { isReported: true }, { new: true })
            .exec();
        if (!photo) {
            throw new common_1.NotFoundException('Photo not found');
        }
        return photo;
    }
    async hidePhoto(id) {
        const photo = await this.photoModel
            .findByIdAndUpdate(id, { isHidden: true }, { new: true })
            .exec();
        if (!photo) {
            throw new common_1.NotFoundException('Photo not found');
        }
        return photo;
    }
    async unhidePhoto(id) {
        const photo = await this.photoModel
            .findByIdAndUpdate(id, { isHidden: false }, { new: true })
            .exec();
        if (!photo) {
            throw new common_1.NotFoundException('Photo not found');
        }
        return photo;
    }
    async deletePhoto(id) {
        const photo = await this.photoModel.findByIdAndDelete(id).exec();
        if (!photo) {
            throw new common_1.NotFoundException('Photo not found');
        }
        if (photo.publicId) {
            const resourceType = photo.fileType === 'video' ? 'video' : 'image';
            await this.uploadService.deleteFile(photo.publicId, resourceType);
        }
    }
};
exports.PhotosService = PhotosService;
exports.PhotosService = PhotosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(photo_schema_1.Photo.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        upload_service_1.UploadService])
], PhotosService);
//# sourceMappingURL=photos.service.js.map