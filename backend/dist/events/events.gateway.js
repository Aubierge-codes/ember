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
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsController = exports.EventsGateway = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const event_emitter_1 = require("@nestjs/event-emitter");
const rxjs_1 = require("rxjs");
let EventsGateway = class EventsGateway {
    constructor(emitter) {
        this.emitter = emitter;
        this.subjects = new Map();
    }
    emit(event, data) {
        this.emitter.emit(event, data);
    }
    getSubject(channel) {
        if (!this.subjects.has(channel)) {
            this.subjects.set(channel, new rxjs_1.Subject());
        }
        return this.subjects.get(channel);
    }
    handleOrderEvent(payload) {
        const sub = this.getSubject('orders');
        sub.next({ data: payload, type: 'order' });
    }
    handleReservationEvent(payload) {
        const sub = this.getSubject('reservations');
        sub.next({ data: payload, type: 'reservation' });
    }
    handleMenuEvent(payload) {
        const sub = this.getSubject('menu');
        sub.next({ data: payload, type: 'menu' });
    }
};
exports.EventsGateway = EventsGateway;
__decorate([
    (0, event_emitter_1.OnEvent)('order.*'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EventsGateway.prototype, "handleOrderEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)('reservation.*'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EventsGateway.prototype, "handleReservationEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)('menu.*'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EventsGateway.prototype, "handleMenuEvent", null);
exports.EventsGateway = EventsGateway = __decorate([
    (0, common_2.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof event_emitter_1.EventEmitter2 !== "undefined" && event_emitter_1.EventEmitter2) === "function" ? _a : Object])
], EventsGateway);
let EventsController = class EventsController {
    constructor(gateway) {
        this.gateway = gateway;
    }
    streamOrders() {
        return this.gateway.getSubject('orders').asObservable();
    }
    streamReservations() {
        return this.gateway.getSubject('reservations').asObservable();
    }
    streamMenu() {
        return this.gateway.getSubject('menu').asObservable();
    }
};
exports.EventsController = EventsController;
__decorate([
    (0, common_1.Sse)('orders'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_b = typeof rxjs_1.Observable !== "undefined" && rxjs_1.Observable) === "function" ? _b : Object)
], EventsController.prototype, "streamOrders", null);
__decorate([
    (0, common_1.Sse)('reservations'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_c = typeof rxjs_1.Observable !== "undefined" && rxjs_1.Observable) === "function" ? _c : Object)
], EventsController.prototype, "streamReservations", null);
__decorate([
    (0, common_1.Sse)('menu'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", typeof (_d = typeof rxjs_1.Observable !== "undefined" && rxjs_1.Observable) === "function" ? _d : Object)
], EventsController.prototype, "streamMenu", null);
exports.EventsController = EventsController = __decorate([
    (0, common_1.Controller)('events'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [EventsGateway])
], EventsController);
//# sourceMappingURL=events.gateway.js.map