import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'test@mail.com', description: 'Email пользователя' })
  email!: string;

  @ApiProperty({ example: '123456', description: 'Пароль' })
  password!: string;
}