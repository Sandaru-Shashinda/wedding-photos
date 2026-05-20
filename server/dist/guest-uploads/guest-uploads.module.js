"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuestUploadsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const upload_module_1 = require("../upload/upload.module");
const photo_schema_1 = require("../photos/schemas/photo.schema");
const guest_uploads_controller_1 = require("./guest-uploads.controller");
const guest_uploads_service_1 = require("./guest-uploads.service");
let GuestUploadsModule = class GuestUploadsModule {
};
exports.GuestUploadsModule = GuestUploadsModule;
exports.GuestUploadsModule = GuestUploadsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: photo_schema_1.Photo.name, schema: photo_schema_1.PhotoSchema }]),
            upload_module_1.UploadModule,
        ],
        controllers: [guest_uploads_controller_1.GuestUploadsController],
        providers: [guest_uploads_service_1.GuestUploadsService],
    })
], GuestUploadsModule);
//# sourceMappingURL=guest-uploads.module.js.map