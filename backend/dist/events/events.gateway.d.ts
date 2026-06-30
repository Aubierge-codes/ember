import { MessageEvent } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Observable, Subject } from 'rxjs';
export declare class EventsGateway {
    private emitter;
    private subjects;
    constructor(emitter: EventEmitter2);
    emit(event: string, data: unknown): void;
    getSubject(channel: string): Subject<MessageEvent>;
    handleOrderEvent(payload: unknown): void;
    handleReservationEvent(payload: unknown): void;
    handleMenuEvent(payload: unknown): void;
}
export declare class EventsController {
    private gateway;
    constructor(gateway: EventsGateway);
    streamOrders(): Observable<MessageEvent>;
    streamReservations(): Observable<MessageEvent>;
    streamMenu(): Observable<MessageEvent>;
}
