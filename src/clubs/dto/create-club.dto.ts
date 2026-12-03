import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateClubDto {
  @ApiProperty({ example: 'Cyber Arena', description: 'Название клуба' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name!: string;

  @ApiProperty({ example: 'ул. Ленина, 10', description: 'Адрес клуба' })
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  address!: string;

  @ApiPropertyOptional({ example: '+7 900 000-00-00', description: 'Телефон' })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  phone?: string;

  @ApiPropertyOptional({
    example: 'Игровой клуб в центре',
    description: 'Описание клуба',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;
}