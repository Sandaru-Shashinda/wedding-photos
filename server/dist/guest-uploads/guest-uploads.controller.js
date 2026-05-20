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
exports.GuestUploadsController = void 0;
const common_1 = require("@nestjs/common");
const admin_token_guard_1 = require("../common/admin-token.guard");
const guest_uploads_service_1 = require("./guest-uploads.service");
let GuestUploadsController = class GuestUploadsController {
    guestUploadsService;
    constructor(guestUploadsService) {
        this.guestUploadsService = guestUploadsService;
    }
    async getAll() {
        return this.guestUploadsService.getAll();
    }
    async delete(id) {
        await this.guestUploadsService.delete(id);
        return { success: true };
    }
};
exports.GuestUploadsController = GuestUploadsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GuestUploadsController.prototype, "getAll", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GuestUploadsController.prototype, "delete", null);
exports.GuestUploadsController = GuestUploadsController = __decorate([
    (0, common_1.Controller)('guest-uploads'),
    (0, common_1.UseGuards)(admin_token_guard_1.AdminTokenGuard),
    __metadata("design:paramtypes", [guest_uploads_service_1.GuestUploadsService])
], GuestUploadsController);
//# sourceMappingURL=guest-uploads.controller.js.map