import { Model } from 'mongoose';
import { Reservation, ReservationDocument } from './reservation.schema';
import { EventsGateway } from '../events/events.gateway';
export declare class ReservationsService {
    private model;
    private events;
    constructor(model: Model<ReservationDocument>, events: EventsGateway);
    findAll(params?: {
        userId?: string;
        restaurantId?: string;
        status?: string;
        limit?: number;
    }): Promise<{
        items: ReservationDocument[];
        total: number;
    }>;
    create(data: Partial<Reservation>): Promise<ReservationDocument>;
    update(id: string, data: Partial<Reservation>): Promise<ReservationDocument>;
    remove(id: string): Promise<void>;
}
