# Club Booking API

REST API для бронирования игровых мест (ПК) в сети компьютерных клубов.
Пользователь регистрируется, входит, выбирает клуб, дату и время, видит свободные
места и бронирует нужное. Одно место нельзя забронировать дважды на пересекающееся время.

## Технологии

- NestJS (TypeScript)
- PostgreSQL + TypeORM
- JWT-авторизация (passport-local, passport-jwt), пароли хэшируются bcrypt
- DTO с валидацией (class-validator, class-transformer)
- Swagger (@nestjs/swagger)

## Возможности

- Регистрация и вход по email и паролю, JWT-токен
- CRUD для клубов и игровых мест
- Поиск свободных мест клуба на выбранное время
- Бронирование, подтверждение, отмена и удаление брони
- Защита от двойной брони (проверка пересечения времени в транзакции с блокировкой)
- Автоматическая документация API на `/docs`

## Структура данных

- **User** (id, email, password-хэш, name)
- **Club** (id, name, address, phone, description)
- **Seat** (id, clubId, number, pricePerHour), номер места уникален внутри клуба
- **Booking** (id, userId, seatId, startTime, endTime, status: pending / confirmed / cancelled)

Связи: Club 1—N Seat, User 1—N Booking, Seat 1—N Booking.

## Запуск

1. Установить зависимости:
   ```bash
   npm install
   ```
2. Создать базу данных PostgreSQL с именем `clubs`.
3. Скопировать `.env.example` в `.env` и заполнить значения (пароль от БД, `JWT_SECRET`).
4. Запустить:
   ```bash
   npm run start:dev
   ```
5. Открыть документацию: http://localhost:3000/docs

Таблицы создаются автоматически при запуске.

## Основные маршруты

| Метод | Адрес | Описание | Токен |
|---|---|---|---|
| POST | /auth/register | Регистрация | нет |
| POST | /auth/login | Вход, получение токена | нет |
| GET | /auth/profile | Текущий пользователь | да |
| GET | /clubs, /clubs/:id | Клубы | нет |
| POST, PATCH, DELETE | /clubs, /clubs/:id | Управление клубами | да |
| GET | /seats, /seats/:id | Места (`?clubId=`) | нет |
| POST, PATCH, DELETE | /seats, /seats/:id | Управление местами | да |
| GET | /bookings/available | Свободные места на время | нет |
| POST | /bookings | Создать бронь | да |
| GET | /bookings/my, /bookings/:id | Мои брони | да |
| PATCH | /bookings/:id/confirm | Подтвердить бронь | да |
| PATCH | /bookings/:id/cancel | Отменить бронь | да |
| DELETE | /bookings/:id | Удалить бронь | да |