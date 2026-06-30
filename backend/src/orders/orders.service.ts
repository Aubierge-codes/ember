/**
 * ember/backend/src/orders/orders.service.ts
 *
 * Changes vs original:
 *  - Injects EventsGateway and emits 'order.created' / 'order.updated' events
 *    so SSE subscribers (admin dashboard, orders page) get live updates.
 *  - findAll now returns { items, total } so pagination is easy on the frontend.
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument, OrderStatus } from './order.schema';
import { EventsGateway } from '../events/events.gateway';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private model: Model<OrderDocument>,
    private events: EventsGateway,
  ) {}

  async findAll(params?: {
    userId?: string;
    restaurantId?: string;
    status?: string;
    limit?: number;
  }): Promise<{ items: OrderDocument[]; total: number }> {
    const filter: Record<string, unknown> = {};
    if (params?.userId) filter.userId = params.userId;
    if (params?.restaurantId) filter.restaurantId = params.restaurantId;
    if (params?.status) filter.status = params.status;

    const query = this.model.find(filter).sort({ createdAt: -1 });
    if (params?.limit) query.limit(Number(params.limit));

    const [items, total] = await Promise.all([
      query.exec(),
      this.model.countDocuments(filter),
    ]);

    return { items, total };
  }

  async findOne(id: string): Promise<OrderDocument> {
    const o = await this.model.findById(id);
    if (!o) throw new NotFoundException('Order not found');
    return o;
  }

  async create(data: Partial<Order>): Promise<OrderDocument> {
    const order = await this.model.create(data);
    this.events.emit('order.created', order.toObject());
    return order;
  }

  async updateStatus(id: string, status: OrderStatus): Promise<OrderDocument> {
    const o = await this.model.findByIdAndUpdate(id, { status }, { new: true });
    if (!o) throw new NotFoundException('Order not found');
    this.events.emit('order.updated', o.toObject());
    return o;
  }
}