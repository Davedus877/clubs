import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsUUID, Min } from 'class-validator';

export class CreateSeatDto {
  @ApiProperty({
    example: '617fe349-367f-472d-aeed-4c4fc6cbf11b',
    description: 'Id клуба, в котором находится место',
  })
  @IsUUID()
  clubId!: string;

  @ApiProperty({ example: 1, description: 'Номер места в клубе' })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  number!: number;

  @ApiProperty({ example: 150, description: 'Цена за час' })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  pricePerHour!: number;
}