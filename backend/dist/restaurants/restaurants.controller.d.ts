import { RestaurantsService } from './restaurants.service';
export declare class RestaurantsController {
    private readonly svc;
    constructor(svc: RestaurantsService);
    findAll(q: {
        search?: string;
        type?: string;
    }): any;
    findMine(req: any): unknown;
    findOne(id: string): Promise<any>;
    create(body: any, req: any): Promise<any>;
    update(id: string, body: any): Promise<any>;
    remove(id: string): Promise<void>;
}
