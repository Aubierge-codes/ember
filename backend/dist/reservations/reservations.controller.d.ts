import { ReservationsService } from './reservations.service';
export declare class ReservationsController {
    private svc;
    constructor(svc: ReservationsService);
    findAll(q: any, req: any): Promise<{
        items: import("./reservation.schema").ReservationDocument[];
        total: number;
    }>;
    create(body: any, req: any): Promise<any>;
    update(id: string, body: any): Promise<any>;
    remove(id: string): Promise<void>;
}
