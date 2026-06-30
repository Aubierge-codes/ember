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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const reservation_schema_1 = require("./reservation.schema");
const events_gateway_1 = require("../events/events.gateway");
let ReservationsService = class ReservationsService {
    constructor(model, events) {
        this.model = model;
        this.events = events;
    }
    async findAll(params) {
        const filter = {};
        if (params?.userId)
            filter.userId = params.userId;
        if (params?.restaurantId)
            filter.restaurantId = params.restaurantId;
        if (params?.status)
            filter.status = params.status;
        const query = this.model.find(filter).sort({ createdAt: -1 });
        if (params?.limit)
            query.limit(Number(params.limit));
        const [items, total] = await Promise.all([
            query.exec(),
            this.model.countDocuments(filter),
        ]);
        return { items, total };
    }
    async create(data) {
        const reservation = await this.model.create(data);
        this.events.emit('reservation.created', reservation.toObject());
        return reservation;
    }
    async update(id, data) {
        const r = await this.model.findByIdAndUpdate(id, data, { new: true });
        if (!r)
            throw new common_1.NotFoundException('Reservation not found');
        this.events.emit('reservation.updated', r.toObject());
        return r;
    }
    async remove(id) {
        const r = await this.model.findByIdAndUpdate(id, { status: 'cancelled' }, { new: true });
        if (r)
            this.events.emit('reservation.cancelled', r.toObject());
    }
};
exports.ReservationsService = ReservationsService;
exports.ReservationsService = ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(reservation_schema_1.Reservation.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, events_gateway_1.EventsGateway])
], ReservationsService);
//# sourceMappingURL=reservations.service.js.map