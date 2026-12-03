import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsUUID } from 'class-validator';

export class AvailableSeatsQueryDto {
  @ApiProperty({
    example: '617fe349-367f-472d-aeed-4c4fc6cbf11b',
    description: 'Id клуба',
  })
  @IsUUID()
  clubId!: string;

  @ApiProperty({ example: '2026-12-10T15:00:00Z', description: 'Начало' })
  @Type(() => Date)
  @IsDate()
  startTime!: Date;

  @ApiProperty({ example: '2026-12-10T17:00:00Z', description: 'Конец' })
  @Type(() => Date)
  @IsDate()
  endTime!: Date;
}