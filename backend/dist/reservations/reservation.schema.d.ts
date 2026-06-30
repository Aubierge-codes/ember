import { Document } from 'mongoose';
export type ReservationDocument = Reservation & Document;
export declare class Reservation {
    userId: string;
    restaurantId: string;
    venue: string;
    date: string;
    time: string;
    guests: number;
    specialRequests: string;
    status: string;
}
export declare const ReservationSchema: any;
