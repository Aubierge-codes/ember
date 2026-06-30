import { Document } from 'mongoose';
export type RestaurantDocument = Restaurant & Document;
export declare class Restaurant {
    name: string;
    address: string;
    phone: string;
    contactPerson: string;
    type: string;
    ownerId: string;
    isActive: boolean;
    operatingHours: Record<string, {
        open: boolean;
        from: string;
        to: string;
    }>;
    description: string;
    imageUrl: string;
    rating: number;
}
export declare const RestaurantSchema: any;
