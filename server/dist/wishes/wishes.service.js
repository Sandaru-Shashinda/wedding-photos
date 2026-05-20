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
exports.WishesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sanitize_1 = require("../common/sanitize");
const wish_schema_1 = require("./schemas/wish.schema");
let WishesService = class WishesService {
    wishModel;
    constructor(wishModel) {
        this.wishModel = wishModel;
    }
    async createWish(dto) {
        const wish = new this.wishModel({
            name: (0, sanitize_1.sanitizeText)(dto.name),
            message: (0, sanitize_1.sanitizeText)(dto.message),
        });
        return wish.save();
    }
    async getWishes() {
        return this.wishModel.find().sort({ createdAt: -1 }).exec();
    }
    async deleteWish(id) {
        const deleted = await this.wishModel.findByIdAndDelete(id).exec();
        if (!deleted) {
            throw new common_1.NotFoundException('Wish not found');
        }
    }
};
exports.WishesService = WishesService;
exports.WishesService = WishesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(wish_schema_1.Wish.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], WishesService);
//# sourceMappingURL=wishes.service.js.map