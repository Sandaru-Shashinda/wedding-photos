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
exports.PreshootService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const upload_service_1 = require("../upload/upload.service");
const preshoot_schema_1 = require("./schemas/preshoot.schema");
let PreshootService = class PreshootService {
    preshootModel;
    uploadService;
    constructor(preshootModel, uploadService) {
        this.preshootModel = preshootModel;
        this.uploadService = uploadService;
    }
    async upload(files) {
        const uploads = await Promise.all(files.map(async (file) => {
            const resourceType = file.mimetype.startsWith('video/') ? 'video' : 'image';
            const upload = await this.uploadService.uploadFile(file.buffer, `preshoot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, 'samashi-wedding/preshoot', resourceType);
            const item = new this.preshootModel({
                fileUrl: upload.url,
                publicId: upload.publicId,
                fileType: resourceType,
            });
            return item.save();
        }));
        return uploads;
    }
    async getAll() {
        return this.preshootModel.find().sort({ createdAt: -1 }).exec();
    }
    async delete(id) {
        const item = await this.preshootModel.findByIdAndDelete(id).exec();
        if (!item) {
            throw new common_1.NotFoundException('Preshoot item not found');
        }
        await this.uploadService.deleteFile(item.publicId, item.fileType === 'video' ? 'video' : 'image');
    }
};
exports.PreshootService = PreshootService;
exports.PreshootService = PreshootService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(preshoot_schema_1.PreshootItem.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        upload_service_1.UploadService])
], PreshootService);
//# sourceMappingURL=preshoot.service.js.map