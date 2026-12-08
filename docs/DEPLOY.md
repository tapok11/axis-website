# Как выложить портфолио на Vercel (бесплатно, HTTPS сам)

Нужно 5 проектов на Vercel. Каждый — отдельная папка. Проще всего: залить папку `axis-website` в GitHub
(одним репозиторием), а в Vercel при импорте указывать **Root Directory** нужной папки.

| # | Проект на Vercel | Root Directory | Переменные |
|---|---|---|---|
| 1 | axis-salon | `demos/01-beauty-booking` | `NEXT_PUBLIC_VERTICAL=salon` |
| 2 | axis-barber | `demos/01-beauty-booking` | `NEXT_PUBLIC_VERTICAL=barber` |
| 3 | axis-clinic | `demos/02-clinic-calculator` | — |
| 4 | axis-autopilot | `demos/03-autopilot` | — |
| 5 | axis-website | `site` | адреса 1–4 (ниже) |

Все демки работают **без ключей** (демо-режим). Framework: Next.js определится сам.

## Порядок
1. Выложить проекты 1–4, скопировать их адреса вида `https://axis-salon.vercel.app`.
2. В проекте 5 (Settings → Environment Variables) добавить:
   - `DEMO_SALON_URL`, `DEMO_BARBER_URL`, `DEMO_CLINIC_URL`, `DEMO_AUTOPILOT_URL` (любой тип, можно Secret; старые имена с NEXT_PUBLIC_ тоже работают)
   - по желанию `NEXT_PUBLIC_CONTACT_WHATSAPP` (цифры, 77001234567) и `NEXT_PUBLIC_CONTACT_TELEGRAM` (без @).
   - в демке 4 можно добавить `NEXT_PUBLIC_AXIS_URL` = адрес сайта 5 (ссылка «Сделано в Axis Website»).
3. Deployments → Redeploy проекта 5.

## Чтобы заявки с сайта студии приходили вам
Telegram (проще): создать бота у @BotFather → `TELEGRAM_BOT_TOKEN`; написать боту и узнать свой chat id → `TELEGRAM_CHAT_ID`; `NOTIFY_CHANNEL=telegram`.
WhatsApp: нужен WhatsApp Cloud API (Meta) → `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TO`; `NOTIFY_CHANNEL=whatsapp`.
Ключи — только в переменных Vercel, никогда в коде.

## Проверить после деплоя
- Демка 1: записаться дважды на одно время → второй раз «время уже заняли».
- Карта 2GIS открывается по кнопке.
- Ссылка на сайт в Telegram показывает красивое превью.
- Отправить тестовую заявку с сайта студии.
