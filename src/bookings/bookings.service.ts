import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, LessThan, MoreThan, Not, Repository } from 'typeorm';
import { Seat } from '../seats/seat.entity.js';
import { Booking } from './booking.entity.js';
import { BookingStatus } from './booking-status.enum.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { AvailableSeatsQueryDto } from './dto/available-seats-query.dto.js';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingsRepository: Repository<Booking>,
    @InjectRepository(Seat)
    private readonly seatsRepository: Repository<Seat>,
    private readonly dataSource: DataSource,
  ) {}

  // Проверка времени: конец позже начала, и это не прошлое
  private checkInterval(startTime: Date, endTime: Date) {
    if (endTime <= startTime) {
      throw new BadRequestException('Время окончания должно быть позже начала');
    }
    if (startTime.getTime() <= Date.now()) {
      throw new BadRequestException('Нельзя бронировать в прошлом');
    }
  }

  // Свободные места клуба на выбранное время
  async findAvailableSeats(query: AvailableSeatsQueryDto) {
    this.checkInterval(query.startTime, query.endTime);

    // Брони этого клуба, которые пересекаются с выбранным временем
    const busy = await this.bookingsRepository.find({
      where: {
        status: Not(BookingStatus.CANCELLED),
        startTime: LessThan(query.endTime),
        endTime: MoreThan(query.startTime),
        seat: { clubId: query.clubId },
      },
    });
    const busyIds = new Set(busy.map((booking) => booking.seatId));

    const seats = await this.seatsRepository.find({
      where: { clubId: query.clubId },
      order: { number: 'ASC' },
    });
    return seats.filter((seat) => !busyIds.has(seat.id));
  }

  // Создать бронь (всё в одной транзакции)
  async create(userId: string, dto: CreateBookingDto) {
    this.checkInterval(dto.startTime, dto.endTime);

    return this.dataSource.transaction(async (manager) => {
      // Блокируем строку места: параллельные брони этого места встанут в очередь
      const seat = await manager.findOne(Seat, {
        where: { id: dto.seatId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!seat) {
        throw new NotFoundException('Место не найдено');
      }

      // Есть ли пересекающаяся бронь на это место
      const conflict = await manager.findOne(Booking, {
        where: {
          seatId: dto.seatId,
          status: Not(BookingStatus.CANCELLED),
          startTime: LessThan(dto.endTime),
          endTime: MoreThan(dto.startTime),
        },
      });
      if (conflict) {
        throw new ConflictException('Место уже занято на это время');
      }

      const booking = manager.create(Booking, {
        userId,
        seatId: dto.seatId,
        startTime: dto.startTime,
        endTime: dto.endTime,
      });
      return manager.save(booking);
    });
  }

  // Мои брони
  findMy(userId: string) {
    return this.bookingsRepository.find({
      where: { userId },
      relations: { seat: { club: true } },
      order: { startTime: 'DESC' },
    });
  }

  // Одна бронь (только владельцу)
  async findOne(id: string, userId: string) {
    const booking = await this.bookingsRepository.findOne({
      where: { id },
      relations: { seat: { club: true } },
    });
    if (!booking) {
      throw new NotFoundException('Бронь не найдена');
    }
    if (booking.userId !== userId) {
      throw new ForbiddenException('Это не ваша бронь');
    }
    return booking;
  }

  // Подтвердить бронь
  async confirm(id: string, userId: string) {
    const booking = await this.findOne(id, userId);
    if (booking.status !== BookingStatus.PENDING) {
      throw new BadRequestException('Подтвердить можно только бронь в ожидании');
    }
    booking.status = BookingStatus.CONFIRMED;
    return this.bookingsRepository.save(booking);
  }

  // Отменить бронь
  async cancel(id: string, userId: string) {
    const booking = await this.findOne(id, userId);
    if (booking.status === BookingStatus.CANCELLED) {
      throw new BadRequestException('Бронь уже отменена');
    }
    booking.status = BookingStatus.CANCELLED;
    return this.bookingsRepository.save(booking);
  }

  // Удалить бронь
  async remove(id: string, userId: string) {
    const booking = await this.findOne(id, userId);
    await this.bookingsRepository.remove(booking);
    return { message: 'Бронь удалена' };
  }
}