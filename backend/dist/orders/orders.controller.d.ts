import { OrdersService } from './orders.service';
import { UsersService } from '../users/users.service';
export declare class OrdersController {
    private svc;
    private usersService;
    constructor(svc: OrdersService, usersService: UsersService);
    findAll(q: any, req: any): unknown;
    findOne(id: string): Promise<any>;
    create(body: any, req: any): Promise<any>;
    updateStatus(id: string, status: any): Promise<any>;
}
