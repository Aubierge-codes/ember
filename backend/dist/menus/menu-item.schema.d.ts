import { Document } from 'mongoose';
export type MenuItemDocument = MenuItem & Document;
export declare class MenuItem {
    restaurantId: string;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
    category: string;
    badge: string;
    isAvailable: boolean;
    emoji: string;
}
export declare const MenuItemSchema: any;
