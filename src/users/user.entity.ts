import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Booking } from '../bookings/booking.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string; // здесь будет хэш bcrypt

  @Column()
  name!: string;

  @OneToMany(() => Booking, (booking) => booking.user)
  bookings!: Relation<Booking[]>;
}