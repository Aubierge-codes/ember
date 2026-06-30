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
exports.OrdersController = void 0;
const common_1 = require("@nestjs/common");
const orders_service_1 = require("./orders.service");
const users_service_1 = require("../users/users.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const roles_guard_1 = require("../auth/roles.guard");
function timeAgo(date) {
    const mins = Math.floor((Date.now() - date.getTime()) / 60000);
    if (mins < 1)
        return 'just now';
    if (mins < 60)
        return `${mins} min ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24)
        return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
}
let OrdersController = class OrdersController {
    constructor(svc, usersService) {
        this.svc = svc;
        this.usersService = usersService;
    }
    async findAll(q, req) {
        const params = req.user.role === 'admin' ? q : { ...q, userId: req.user.id };
        const orders = await this.svc.findAll(params);
        const items = await Promise.all(orders.items.map(async (o) => {
            let customer = 'Guest';
            try {
                const user = await this.usersService.findById(o.userId);
                customer = user.name;
            }
            catch { }
            return {
                id: o._id.toString(),
                _id: o._id.toString(),
                userId: o.userId,
                restaurantId: o.restaurantId,
                items: o.items,
                itemsSummary: o.items.map((i) => `${i.name} × ${i.qty}`).join(', '),
                subtotal: o.subtotal,
                total: o.total,
                status: o.status,
                type: o.type,
                specialInstructions: o.specialInstructions,
                createdAt: o.createdAt,
                customer,
                time: timeAgo(o.createdAt),
            };
        }));
        return { items };
    }
    findOne(id) {
        return this.svc.findOne(id);
    }
    create(body, req) {
        const subtotal = body.items.reduce((s, i) => s + i.price * i.qty, 0);
        const deliveryFee = body.type === 'delivery' ? 3.5 : 0;
        const tax = subtotal * 0.08;
        return this.svc.create({
            ...body,
            userId: req.user.id,
            subtotal,
            deliveryFee,
            tax,
            total: subtotal + deliveryFee + tax,
        });
    }
    updateStatus(id, status) {
        return this.svc.updateStatus(id, status);
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_guard_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "updateStatus", null);
exports.OrdersController = OrdersController = __decorate([
    (0, common_1.Controller)('orders'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [orders_service_1.OrdersService,
        users_service_1.UsersService])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map