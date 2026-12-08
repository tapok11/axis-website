# Демка 1 — онлайн-запись для салона и барбершопа (Axis Website)

Один движок, два отдельных сайта:

| Сайт | Команда | Переменная |
|------|---------|------------|
| Студия красоты «ЛИНИЯ» (светлая тема) | `npm run dev` | `NEXT_PUBLIC_VERTICAL=salon` |
| Барбершоп «ГРАНЬ» (тёмная тема) | `npm run dev:barber` | `NEXT_PUBLIC_VERTICAL=barber` |

## Запуск
```bash
npm install
npm run dev          # салон → http://localhost:3000
npm run dev:barber   # барбершоп
```

## Где что менять
- `src/config/markets/` — всё, что зависит от страны: валюта, формат телефона, карта (2GIS / Google), закон о персональных данных, язык. Рынок выбирается `NEXT_PUBLIC_MARKET`.
- `src/content/kz/studio.ts` и `src/content/kz/barber.ts` — тексты, услуги, цены, мастера, фото, FAQ, контакты. Для нового клиента обычно меняется только этот файл.
- `src/app/globals.css` — цвета тем `salon` и `barber`.
- `src/lib/booking-demo.ts` — демо-расписание. На Шаге 3 заменяется сервером и базой.

## Деплой на Vercel (два сайта из одной папки)
1. Залить папку в GitHub.
2. В Vercel создать проект → Environment Variables: `NEXT_PUBLIC_VERTICAL=salon`.
3. Создать второй проект из того же репозитория с `NEXT_PUBLIC_VERTICAL=barber`.
HTTPS включается автоматически.

## Что есть
- Главная, онлайн-запись в 4 шага, «Спасибо», политика, 404, превью для Telegram/WhatsApp, закреплённая кнопка на мобильном, FAQ, карта 2GIS.
- Сервер: `/api/slots`, `/api/booking`, `/api/lead` — проверка полей, защита от двойной записи, антиспам, уведомления владельцу.
- Отчёт аудитора: `docs/AUDIT.md`.

## Подключение базы и уведомлений (по желанию)
Без переменных сайт работает в **демо-режиме**: записи хранятся в памяти сервера, уведомления пишутся в лог.
1. Supabase → SQL Editor → выполнить `supabase/migrations/0001_booking.sql`.
2. Заполнить в Vercel: `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
3. Уведомления: `NOTIFY_CHANNEL=telegram` + `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — или `NOTIFY_CHANNEL=whatsapp` + `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TO`.
4. Антиспам на нескольких серверах: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.

## Плагины
GSAP + @gsap/react, Lenis, React Bits (`src/components/react-bits/`): SplitText, AnimatedContent, Stepper, Masonry, TiltedCard, Noise.
Добавить ещё: `npx shadcn@latest add @react-bits/<Component>-TS-TW`.
