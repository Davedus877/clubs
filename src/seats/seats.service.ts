import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Club } from '../clubs/club.entity.js';
import { Seat } from './seat.entity.js';
import { CreateSeatDto } from './dto/create-seat.dto.js';
import { UpdateSeatDto } from './dto/update-seat.dto.js'
@Injectable()
export class SeatsService {
  constructor(
    @InjectRepository(Seat)
    private readonly seatsRepository: Repository<Seat>,
    @InjectRepository(Club)
    private readonly clubsRepository: Repository<Club>,
  ) {}

  // Все места, а если передан clubId, то только места этого клуба
  findAll(clubId?: string) {
    return this.seatsRepository.find({
      where: clubId ? { clubId } : {},
      order: { number: 'ASC' },
    });
  }

  async findOne(id: string) {
    const seat = await this.seatsRepository.findOne({ where: { id } });
    if (!seat) {
      throw new NotFoundException('Место не найдено');
    }
    return seat;
  }

  async create(dto: CreateSeatDto) {
    const club = await this.clubsRepository.findOne({
      where: { id: dto.clubId },
    });
    if (!club) {
      throw new NotFoundException('Клуб не найден');
    }

    const duplicate = await this.seatsRepository.findOne({
      where: { clubId: dto.clubId, number: dto.number },
    });
    if (duplicate) {
      throw new ConflictException('Место с таким номером уже есть в клубе');
    }

    const seat = this.seatsRepository.create(dto);
    return this.seatsRepository.save(seat);
  }

  async update(id: string, dto: UpdateSeatDto) {
    const seat = await this.findOne(id);

    if (dto.number !== undefined && dto.number !== seat.number) {
      const duplicate = await this.seatsRepository.findOne({
        where: { clubId: seat.clubId, number: dto.number },
      });
      if (duplicate) {
        throw new ConflictException('Место с таким номером уже есть в клубе');
      }
    }

    Object.assign(seat, dto);
    return this.seatsRepository.save(seat);
  }

  async remove(id: string) {
    const seat = await this.findOne(id);
    await this.seatsRepository.remove(seat);
    return { message: 'Место удалено' };
  }
}