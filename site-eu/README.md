# Сайт-визитка Axis Website — версия для Европы (EU/UK)

Отдельная копия визитки из `site/` для европейского рынка. Казахская визитка (`site/`) не тронута.
Next.js 16, Tailwind 4, GSAP, Lenis. Тот же дизайн: тёмная тема, лайм, Unbounded + Manrope.

## Что отличается от казахской версии
- Весь сайт на английском (`lang="en"`), переключатель языков в шапке: EN активен, DE / PL / FR — «coming soon».
- Цены в евро: от €490 / €690 / €890, запуск 7–14 дней. Вместо 2GIS — Google Maps и Google Reviews.
- 6 ниш: бьюти, локальная торговля, клиники с калькулятором + отели и шале, архитектура и ремонт, B2B-услуги.
- Форма: обязательный рабочий email, телефон необязательный в любом международном формате, 6 ниш + Other.
- GDPR: баннер cookie (Accept all / Reject all / Settings, выбор в localStorage), `/privacy` по GDPR, `/legal` (Impressum).
- Доступность WCAG 2.1 AA: контраст подзаголовка, видимый фокус, aria-атрибуты, проверено axe-core.

## Аналитика и cookie
Аналитики на сайте нет. Если её добавят, загружать только через `onConsent("analytics", ...)` из `src/lib/consent.ts` —
тогда скрипт не запустится, пока посетитель не нажмёт «Accept all» или не включит аналитику в настройках.

## Заявки
`POST /api/lead`: проверка на сервере (zod), ниша только из списка, ловушка для ботов, лимит 5 заявок за 10 минут с IP,
уведомление владельцу в Telegram или WhatsApp (на русском), запись в Supabase (`supabase/migrations/0001_leads.sql`, есть колонка email).

## Заявки на почту (Resend)

Каждая заявка из формы #contact может приходить письмом. Пока ключи не заданы, сайт работает как раньше, письма просто не отправляются.

1. Зарегистрируйтесь на resend.com той почтой, куда хотите получать заявки.
2. В Resend откройте API Keys → Create API Key, скопируйте ключ (начинается с `re_`).
3. В Vercel, проект site-eu → Settings → Environment Variables добавьте:
   - `RESEND_API_KEY` — ключ из шага 2;
   - `LEAD_EMAIL_TO` — ваша почта (та же, что в Resend);
   - `NEXT_PUBLIC_CONTACT_EMAIL` — почта, которую видят клиенты (в /privacy, футере, ссылки mailto).
4. Deployments → ⋯ → Redeploy. Отправьте тестовую заявку — письмо придёт от onboarding@resend.dev, кнопка «Ответить» отвечает клиенту.

Когда купите домен: подключите его в Resend (Domains), затем задайте `LEAD_EMAIL_FROM`, например `Axis Website <hello@ваш-домен>`. Тогда письма можно слать на любые адреса.

## Деплой на Vercel (второй проект)
1. Vercel → Add New → Project → тот же репозиторий `axis-website`.
2. Root Directory: `site-eu`. Framework: Next.js (определится сам).
3. Environment Variables — см. `.env.example` (минимум: адреса демок `DEMO_*_URL` и `NEXT_PUBLIC_CONTACT_EMAIL`).
4. Deploy. Адрес будет вида `axis-website-eu-xxxx.vercel.app`.

## Запуск
```bash
npm install && npm run dev
```
