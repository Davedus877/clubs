import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'test@mail.com', description: 'Email пользователя' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: '123456', description: 'Пароль (от 6 символов)' })
  @IsString()
  @MinLength(6)
  @MaxLength(50)
  password!: string;

  @ApiProperty({ example: 'Алексей', description: 'Имя пользователя' })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name!: string;
}