import { Model } from 'mongoose';
import { MenuItem, MenuItemDocument } from './menu-item.schema';
import { EventsGateway } from '../events/events.gateway';
export declare class MenusService {
    private model;
    private events;
    constructor(model: Model<MenuItemDocument>, events: EventsGateway);
    getMenu(restaurantId: string, category?: string, showAll?: boolean): any;
    getItem(id: string): Promise<MenuItemDocument>;
    addItem(restaurantId: string, data: Partial<MenuItem>): Promise<MenuItemDocument>;
    updateItem(restaurantId: string, id: string, data: Partial<MenuItem>): Promise<MenuItemDocument>;
    deleteItem(restaurantId: string, id: string): Promise<void>;
}
