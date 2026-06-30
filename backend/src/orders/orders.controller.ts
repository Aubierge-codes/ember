import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { UsersService } from '../users/users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/roles.guard';

function timeAgo(date: Date): string {
  const mins = Math.floor((Date.now() - date.getTime()) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(
    private svc: OrdersService,
    private usersService: UsersService,
  ) {}

  @Get()
  async findAll(@Query() q: any, @Request() req) {
    const params =
      req.user.role === 'admin' ? q : { ...q, userId: req.user.id };
    const orders = await this.svc.findAll(params);

    const items = await Promise.all(
      orders.items.map(async (o) => {
        let customer = 'Guest';
        try {
          const user = await this.usersService.findById(o.userId);
          customer = user.name;
        } catch {}

        return {
          id: o._id.toString(),
          _id: o._id.toString(),
          userId: o.userId,
          restaurantId: o.restaurantId,
          items: o.items,
          itemsSummary: o.items.map((i) => `${i.name} × ${i.qty}`).join(', '),
          subtotal: o.subtotal,
          total: o.total,
          status: o.status,
          type: o.type,
          specialInstructions: o.specialInstructions,
          createdAt: o.createdAt,
          customer,
          time: timeAgo(o.createdAt),
        };
      }),
    );

    return { items };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post()
  create(@Body() body: any, @Request() req) {
    const subtotal = body.items.reduce((s: number, i: any) => s + i.price * i.qty, 0);
    const deliveryFee = body.type === 'delivery' ? 3.5 : 0;
    const tax = subtotal * 0.08;
    return this.svc.create({
      ...body,
      userId: req.user.id,
      subtotal,
      deliveryFee,
      tax,
      total: subtotal + deliveryFee + tax,
    });
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles('admin')
  updateStatus(@Param('id') id: string, @Body('status') status: any) {
    return this.svc.updateStatus(id, status);
  }
}
