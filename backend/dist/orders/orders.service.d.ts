import { Model } from 'mongoose';
import { Order, OrderDocument, OrderStatus } from './order.schema';
import { EventsGateway } from '../events/events.gateway';
export declare class OrdersService {
    private model;
    private events;
    constructor(model: Model<OrderDocument>, events: EventsGateway);
    findAll(params?: {
        userId?: string;
        restaurantId?: string;
        status?: string;
        limit?: number;
    }): Promise<{
        items: OrderDocument[];
        total: number;
    }>;
    findOne(id: string): Promise<OrderDocument>;
    create(data: Partial<Order>): Promise<OrderDocument>;
    updateStatus(id: string, status: OrderStatus): Promise<OrderDocument>;
}
