/**
 * ember/backend/src/menus/menus.service.ts
 *
 * Changes vs original:
 *  - Injects EventsGateway and emits 'menu.created' / 'menu.updated' / 'menu.deleted'
 *    so the user-facing menu page refreshes in real time when admin adds/edits dishes.
 *  - getMenu now returns ALL items (available + unavailable) when called with
 *    showAll=true so the admin page can see toggled-off items.
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MenuItem, MenuItemDocument } from './menu-item.schema';
import { EventsGateway } from '../events/events.gateway';

@Injectable()
export class MenusService {
  constructor(
    @InjectModel(MenuItem.name) private model: Model<MenuItemDocument>,
    private events: EventsGateway,
  ) {}

  /** User-facing: only available items. Admin: pass showAll=true */
  getMenu(restaurantId: string, category?: string, showAll = false) {
    const filter: Record<string, unknown> = { restaurantId };
    if (!showAll) filter.isAvailable = true;
    if (category) filter.category = category;
    return this.model.find(filter).sort({ category: 1, name: 1 });
  }

  async getItem(id: string): Promise<MenuItemDocument> {
    const item = await this.model.findById(id);
    if (!item) throw new NotFoundException('Menu item not found');
    return item;
  }

  async addItem(
    restaurantId: string,
    data: Partial<MenuItem>,
  ): Promise<MenuItemDocument> {
    const item = await this.model.create({ ...data, restaurantId });
    this.events.emit('menu.created', item.toObject());
    return item;
  }

  async updateItem(
    restaurantId: string,
    id: string,
    data: Partial<MenuItem>,
  ): Promise<MenuItemDocument> {
    const item = await this.model.findOneAndUpdate(
      { _id: id, restaurantId },
      data,
      { new: true },
    );
    if (!item) throw new NotFoundException('Menu item not found');
    this.events.emit('menu.updated', item.toObject());
    return item;
  }

  async deleteItem(restaurantId: string, id: string): Promise<void> {
    const item = await this.model.findOneAndUpdate(
      { _id: id, restaurantId },
      { isAvailable: false },
      { new: true },
    );
    if (item) this.events.emit('menu.deleted', item.toObject());
  }
}