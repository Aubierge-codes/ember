/**
 * ember/backend/src/reservations/reservations.service.ts
 *
 * Changes vs original:
 *  - Emits 'reservation.created' / 'reservation.updated' / 'reservation.cancelled'
 *    so SSE subscribers get live updates.
 *  - findAll returns { items, total } for consistent pagination shape.
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reservation, ReservationDocument } from './reservation.schema';
import { EventsGateway } from '../events/events.gateway';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectModel(Reservation.name) private model: Model<ReservationDocument>,
    private events: EventsGateway,
  ) {}

  async findAll(params?: {
    userId?: string;
    restaurantId?: string;
    status?: string;
    limit?: number;
  }): Promise<{ items: ReservationDocument[]; total: number }> {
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

  async create(data: Partial<Reservation>): Promise<ReservationDocument> {
    const reservation = await this.model.create(data);
    this.events.emit('reservation.created', reservation.toObject());
    return reservation;
  }

  async update(
    id: string,
    data: Partial<Reservation>,
  ): Promise<ReservationDocument> {
    const r = await this.model.findByIdAndUpdate(id, data, { new: true });
    if (!r) throw new NotFoundException('Reservation not found');
    this.events.emit('reservation.updated', r.toObject());
    return r;
  }

  async remove(id: string): Promise<void> {
    const r = await this.model.findByIdAndUpdate(
      id,
      { status: 'cancelled' },
      { new: true },
    );
    if (r) this.events.emit('reservation.cancelled', r.toObject());
  }
}