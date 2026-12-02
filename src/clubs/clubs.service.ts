import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Club } from './club.entity.js';
import { CreateClubDto } from './dto/create-club.dto.js';
import { UpdateClubDto } from './dto/update-club.dto.js';

@Injectable()
export class ClubsService {
  constructor(
    @InjectRepository(Club)
    private readonly clubsRepository: Repository<Club>,
  ) {}

  findAll() {
    return this.clubsRepository.find();
  }

  // Один клуб вместе с его местами
  async findOne(id: string) {
    const club = await this.clubsRepository.findOne({
      where: { id },
      relations: { seats: true },
    });
    if (!club) {
      throw new NotFoundException('Клуб не найден');
    }
    return club;
  }

  create(dto: CreateClubDto) {
    const club = this.clubsRepository.create(dto);
    return this.clubsRepository.save(club);
  }

  async update(id: string, dto: UpdateClubDto) {
    const club = await this.clubsRepository.findOne({ where: { id } });
    if (!club) {
      throw new NotFoundException('Клуб не найден');
    }
    Object.assign(club, dto); // суём в клуб все поля из dto
    return this.clubsRepository.save(club);
  }

  async remove(id: string) {
    const club = await this.clubsRepository.findOne({ where: { id } });
    if (!club) {
      throw new NotFoundException('Клуб не найден');
    }
    await this.clubsRepository.remove(club);
    return { message: 'Клуб удалён' };
  }
}