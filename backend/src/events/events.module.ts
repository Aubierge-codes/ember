/**
 * ember/backend/src/events/events.module.ts
 */
import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { EventsController, EventsGateway } from './events.gateway';

@Module({
  imports: [EventEmitterModule.forRoot()],
  controllers: [EventsController],
  providers: [EventsGateway],
  exports: [EventsGateway],
})
export class EventsModule {}