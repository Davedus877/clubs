import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsUUID } from 'class-validator';

export class CreateBookingDto {
  @ApiProperty({
    example: '7abb5e2e-da3d-4e84-b152-b1ead457ad0e',
    description: 'Id места',
  })
  @IsUUID()
  seatId!: string;

  @ApiProperty({
    example: '2026-12-10T15:00:00Z',
    description: 'Начало брони (в будущем)',
  })
  @Type(() => Date)
  @IsDate()
  startTime!: Date;

  @ApiProperty({
    example: '2026-12-10T17:00:00Z',
    description: 'Конец брони (позже начала)',
  })
  @Type(() => Date)
  @IsDate()
  endTime!: Date;
}