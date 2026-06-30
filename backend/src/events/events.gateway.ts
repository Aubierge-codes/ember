/**
 * ember/backend/src/events/events.gateway.ts
 *
 * Simple Server-Sent Events (SSE) gateway.
 * No extra packages needed — uses NestJS built-in Sse + EventEmitter.
 *
 * Usage from any service:
 *   constructor(private events: EventsGateway) {}
 *   this.events.emit('order.updated', order);
 */

import { Controller, Sse, MessageEvent, UseGuards } from '@nestjs/common';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { Observable, Subject } from 'rxjs';

@Injectable()
export class EventsGateway {
  private subjects = new Map<string, Subject<MessageEvent>>();

  constructor(private emitter: EventEmitter2) {}

  /** Call from any service to push an event to all SSE subscribers */
  emit(event: string, data: unknown) {
    this.emitter.emit(event, data);
  }

  /** Returns (or creates) the Subject for a channel */
  getSubject(channel: string): Subject<MessageEvent> {
    if (!this.subjects.has(channel)) {
      this.subjects.set(channel, new Subject<MessageEvent>());
    }
    return this.subjects.get(channel)!;
  }

  @OnEvent('order.*')
  handleOrderEvent(payload: unknown) {
    const sub = this.getSubject('orders');
    sub.next({ data: payload, type: 'order' } as MessageEvent);
  }

  @OnEvent('reservation.*')
  handleReservationEvent(payload: unknown) {
    const sub = this.getSubject('reservations');
    sub.next({ data: payload, type: 'reservation' } as MessageEvent);
  }

  @OnEvent('menu.*')
  handleMenuEvent(payload: unknown) {
    const sub = this.getSubject('menu');
    sub.next({ data: payload, type: 'menu' } as MessageEvent);
  }
}

@Controller('events')
@UseGuards(JwtAuthGuard)
export class EventsController {
  constructor(private gateway: EventsGateway) {}

  @Sse('orders')
  streamOrders(): Observable<MessageEvent> {
    return this.gateway.getSubject('orders').asObservable();
  }

  @Sse('reservations')
  streamReservations(): Observable<MessageEvent> {
    return this.gateway.getSubject('reservations').asObservable();
  }

  @Sse('menu')
  streamMenu(): Observable<MessageEvent> {
    return this.gateway.getSubject('menu').asObservable();
  }
}