import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Настройки документации
  const config = new DocumentBuilder()
    .setTitle('Club Booking API')
    .setDescription('API для бронирования игровых мест в компьютерных клубах')
    .setVersion('1.0')
    .addBearerAuth() // кнопка Authorize для JWT-токена
    .build();

  // Создаём страницу документации и подключаем на маршрут /docs
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();