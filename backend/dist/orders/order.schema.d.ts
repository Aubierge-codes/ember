import { Document } from 'mongoose';
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
export type OrderType = 'delivery' | 'pickup';
export type OrderDocument = Order & Document;
export declare class Order {
    userId: string;
    restaurantId: string;
    items: {
        menuItemId: string;
        name: string;
        price: number;
        qty: number;
    }[];
    subtotal: number;
    deliveryFee: number;
    tax: number;
    total: number;
    status: OrderStatus;
    type: OrderType;
    specialInstructions: string;
    promoCode: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const OrderSchema: any;
