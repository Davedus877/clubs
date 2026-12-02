import {Column,Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
  type Relation,
} from 'typeorm';
import { Club } from '../clubs/club.entity.js';
import { Booking } from '../bookings/booking.entity.js';

@Entity('seats')
@Unique(['clubId', 'number'])
export class Seat {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  clubId!: string;

  @ManyToOne(() => Club, (club) => club.seats, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clubId' })
  club!: Relation<Club>;

  @Column({ type: 'int' })
  number!: number;

  @Column({
    type: 'numeric',
    precision: 10,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  pricePerHour!: number;

  @OneToMany(() => Booking, (booking) => booking.seat)
  bookings!: Relation<Booking[]>;
}