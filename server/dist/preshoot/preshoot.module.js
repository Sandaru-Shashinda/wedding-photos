"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PreshootModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const upload_module_1 = require("../upload/upload.module");
const preshoot_controller_1 = require("./preshoot.controller");
const preshoot_service_1 = require("./preshoot.service");
const preshoot_schema_1 = require("./schemas/preshoot.schema");
let PreshootModule = class PreshootModule {
};
exports.PreshootModule = PreshootModule;
exports.PreshootModule = PreshootModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: preshoot_schema_1.PreshootItem.name, schema: preshoot_schema_1.PreshootSchema }]),
            upload_module_1.UploadModule,
        ],
        controllers: [preshoot_controller_1.PreshootController],
        providers: [preshoot_service_1.PreshootService],
    })
], PreshootModule);
//# sourceMappingURL=preshoot.module.js.map