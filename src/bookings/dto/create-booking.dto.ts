import { Type } from 'class-transformer';
import { IsDate, IsUUID } from 'class-validator';

export class CreateBookingDto {
  @IsUUID()
  seatId!: string;

  @Type(() => Date)
  @IsDate()
  startTime!: Date;

  @Type(() => Date)
  @IsDate()
  endTime!: Date;
}