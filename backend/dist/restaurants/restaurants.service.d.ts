import { Model } from 'mongoose';
import { Restaurant, RestaurantDocument } from './restaurant.schema';
export declare class RestaurantsService {
    private model;
    constructor(model: Model<RestaurantDocument>);
    findAll(params?: {
        search?: string;
        type?: string;
    }): any;
    findOne(id: string): Promise<RestaurantDocument>;
    findByOwner(ownerId: string): Promise<RestaurantDocument | null>;
    create(data: Partial<Restaurant>): Promise<RestaurantDocument>;
    update(id: string, data: Partial<Restaurant>): Promise<RestaurantDocument>;
    remove(id: string): Promise<void>;
}
