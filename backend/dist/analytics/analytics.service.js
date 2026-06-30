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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const order_schema_1 = require("../orders/order.schema");
const restaurant_schema_1 = require("../restaurants/restaurant.schema");
const user_schema_1 = require("../users/user.schema");
let AnalyticsService = class AnalyticsService {
    constructor(orderModel, restaurantModel, userModel) {
        this.orderModel = orderModel;
        this.restaurantModel = restaurantModel;
        this.userModel = userModel;
    }
    async getDashboardStats() {
        const [orders, activeRestaurants, newUsers] = await Promise.all([
            this.orderModel.find().exec(),
            this.restaurantModel.countDocuments({ isActive: true }),
            this.userModel.countDocuments({
                createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
            }),
        ]);
        const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
        const totalOrders = orders.length;
        const delivered = orders.filter((o) => o.status === 'delivered').length;
        const pending = orders.filter((o) => o.status === 'pending').length;
        return {
            totalRevenue: Math.round(totalRevenue * 100) / 100,
            totalOrders,
            delivered,
            pending,
            activeRestaurants,
            newUsers,
        };
    }
    async getRevenue(period) {
        const days = period === '7d' ? 7 : period === '90d' ? 90 : 30;
        const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
        const orders = await this.orderModel
            .find({ createdAt: { $gte: since } })
            .sort({ createdAt: -1 })
            .exec();
        const grouped = {};
        orders.forEach((o) => {
            const key = o.createdAt.toISOString().split('T')[0];
            grouped[key] = (grouped[key] || 0) + o.total;
        });
        return Object.entries(grouped)
            .map(([date, revenue]) => ({ date, revenue: Math.round(revenue * 100) / 100 }))
            .sort((a, b) => a.date.localeCompare(b.date));
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __param(1, (0, mongoose_1.InjectModel)(restaurant_schema_1.Restaurant.name)),
    __param(2, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object, typeof (_c = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _c : Object])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map