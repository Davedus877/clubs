import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsUUID, Min } from 'class-validator';

export class CreateSeatDto {
  @IsUUID()
  clubId!: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  number!: number;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  pricePerHour!: number;
}
