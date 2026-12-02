import { Type } from 'class-transformer';
import { IsDate, IsUUID } from 'class-validator';

export class AvailableSeatsQueryDto {
  @IsUUID()
  clubId!: string;

  @Type(() => Date)
  @IsDate()
  startTime!: Date;

  @Type(() => Date)
  @IsDate()
  endTime!: Date;
}