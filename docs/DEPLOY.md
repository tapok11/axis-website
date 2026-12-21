# Как выложить портфолио на Vercel (бесплатно, HTTPS сам)

Нужно 8 проектов на Vercel. Каждый — отдельная папка. Проще всего: залить папку `axis-website` в GitHub
(одним репозиторием), а в Vercel при импорте указывать **Root Directory** нужной папки.

| # | Проект на Vercel | Root Directory | Переменные |
|---|---|---|---|
| 1 | axis-salon | `demos/01-beauty-booking` | `NEXT_PUBLIC_VERTICAL=salon` |
| 2 | axis-barber | `demos/01-beauty-booking` | `NEXT_PUBLIC_VERTICAL=barber` |
| 3 | axis-clinic | `demos/02-clinic-calculator` | — |
| 4 | axis-autopilot | `demos/03-autopilot` | — |
| 6 | axis-shop | `demos/04-local-shop` | — |
| 7 | axis-admin | `demos/05-admin-panel` | `NEXT_PUBLIC_AXIS_URL` = адрес визитки (кнопка «Хочу такую же») |
| 8 | axis-whatsapp | `demos/06-whatsapp-booking` | `NEXT_PUBLIC_AXIS_URL` = адрес визитки (кнопка «Хочу такого бота») |
| 5 | axis-website | `site` | адреса 1–4, 6, 7 и 8 (ниже) |

Все демки работают **без ключей** (демо-режим). Framework: Next.js определится сам.

## Порядок
1. Выложить проекты 1–4 и 6 (мини-магазин), скопировать их адреса вида `https://axis-salon.vercel.app`.
2. В проекте 5 (Settings → Environment Variables) добавить:
   - `DEMO_SALON_URL`, `DEMO_BARBER_URL`, `DEMO_CLINIC_URL`, `DEMO_AUTOPILOT_URL`, `DEMO_SHOP_URL` (можно не задавать: по умолчанию https://04-local-shop.vercel.app) (любой тип, можно Secret; старые имена с NEXT_PUBLIC_ тоже работают)
   - `DEMO_ADMIN_URL` — адрес проекта 7 (демо-админка). Пока не задан, карточки «05 · Админка владельца» на сайте нет.
   - `DEMO_WHATSAPP_URL` — адрес проекта 8 (запись через WhatsApp). Пока не задан, кнопка в карточке «06» показывает «скоро».
   - **`NEXT_PUBLIC_CONTACT_WHATSAPP`** (цифры, 77001234567) и **`NEXT_PUBLIC_CONTACT_TELEGRAM`** (без @) — без них кнопки мессенджеров в нижней панели, у формы, в футере и в /privacy не показываются. По желанию `NEXT_PUBLIC_CONTACT_EMAIL` (для /privacy).
   - переменные с NEXT_PUBLIC_ вшиваются при сборке: после изменения нужен Redeploy.
   - в демке 4 (Автопилот) и в мини-магазине можно добавить `NEXT_PUBLIC_AXIS_URL` = адрес сайта 5 (ссылка «Сделано в Axis Website»).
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

## Английские версии демок для европейской визитки (site-eu)

Те же папки, новый проект Vercel на каждую демку. Казахские проекты не трогаем.

| Проект Vercel | Root Directory | Переменные |
|---|---|---|
| салон EN | `demos/01-beauty-booking` | `NEXT_PUBLIC_MARKET=eu`, `NEXT_PUBLIC_VERTICAL=salon` |
| барбершоп EN | `demos/01-beauty-booking` | `NEXT_PUBLIC_MARKET=eu`, `NEXT_PUBLIC_VERTICAL=barber` |
| клиника EN | `demos/02-clinic-calculator` | `NEXT_PUBLIC_MARKET=eu` |
| Автопилот EN | `demos/03-autopilot` | `NEXT_PUBLIC_MARKET=eu` |
| магазин EN | `demos/04-local-shop` | `NEXT_PUBLIC_MARKET=eu` |

Без Supabase демки работают в режиме памяти, как казахские. Для салона EN не задавайте Supabase-переменные, пока база не готова.

Потом в проекте **site-eu** → Settings → Environment Variables:
- `DEMO_SALON_URL`, `DEMO_BARBER_URL`, `DEMO_CLINIC_URL`, `DEMO_AUTOPILOT_URL`, `DEMO_SHOP_URL` — адреса новых английских проектов;
- `NEXT_PUBLIC_DEMOS_LANG=en` — убирает подпись «Interface in Russian»;
- `DEMO_SALON_NOTE=off` — убирает пометку про салон, когда запись в салоне EN работает.
Затем Redeploy.

В английском Автопилоте бот отзывов зовёт в Google всех клиентов, а низкая оценка дополнительно уведомляет владельца: отбирать только хорошие отзывы запрещают правила Google и законы ЕС.

## Лимит сборок Vercel: каждый проект собирается только при изменении своей папки

В каждой папке-проекте (`site/`, `site-eu/`, `demos/0*/`) лежит `vercel.json` с
`"ignoreCommand": "git diff --quiet HEAD^ HEAD -- ."`. Если в коммите папка проекта не менялась,
Vercel помечает сборку как «Canceled / Ignored Build Step» и она не тратит дневной лимит.
Работает, когда у проекта в Vercel Root Directory указан именно его каталог.

- Нужна новая версия после смены переменных — **Redeploy** последнего деплоя (он не проверяет команду).
- Нужен свежий код из main — Deployments → «⋯» → Create Deployment → ветка `main`.
