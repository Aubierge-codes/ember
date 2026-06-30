import { Model } from 'mongoose';
import { OrderDocument } from '../orders/order.schema';
import { RestaurantDocument } from '../restaurants/restaurant.schema';
import { UserDocument } from '../users/user.schema';
export declare class AnalyticsService {
    private orderModel;
    private restaurantModel;
    private userModel;
    constructor(orderModel: Model<OrderDocument>, restaurantModel: Model<RestaurantDocument>, userModel: Model<UserDocument>);
    getDashboardStats(): unknown;
    getRevenue(period: string): unknown;
}
