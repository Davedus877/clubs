import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Club } from '../clubs/club.entity.js';
import { Seat } from './seat.entity.js';
import { SeatsController } from './seats.controller.js';
import { SeatsService } from './seats.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Seat, Club])],
  controllers: [SeatsController],
  providers: [SeatsService],
})
export class SeatsModule {}