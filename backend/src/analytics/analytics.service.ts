import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from '../orders/order.schema';
import { Restaurant, RestaurantDocument } from '../restaurants/restaurant.schema';
import { User, UserDocument } from '../users/user.schema';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(Restaurant.name) private restaurantModel: Model<RestaurantDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async getDashboardStats() {
    const [orders, activeRestaurants, newUsers] = await Promise.all([
      this.orderModel.find().exec(),
      this.restaurantModel.countDocuments({ isActive: true }),
      this.userModel.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
      }),
    ]);

    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    const totalOrders = orders.length;
    const delivered = orders.filter((o) => o.status === 'delivered').length;
    const pending = orders.filter((o) => o.status === 'pending').length;

    return {
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      totalOrders,
      delivered,
      pending,
      activeRestaurants,
      newUsers,
    };
  }

  async getRevenue(period: string) {
    const days = period === '7d' ? 7 : period === '90d' ? 90 : 30;
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const orders = await this.orderModel
      .find({ createdAt: { $gte: since } })
      .sort({ createdAt: -1 })
      .exec();

    const grouped: Record<string, number> = {};
    orders.forEach((o) => {
      const key = o.createdAt.toISOString().split('T')[0];
      grouped[key] = (grouped[key] || 0) + o.total;
    });

    return Object.entries(grouped)
      .map(([date, revenue]) => ({ date, revenue: Math.round(revenue * 100) / 100 }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }
}
