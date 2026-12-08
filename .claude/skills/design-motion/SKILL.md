---
name: design-motion
description: Правила анимаций Axis Website на GSAP, Lenis и React Bits в Next.js. Используй при добавлении скролл-эффектов, появления секций и микроанимаций.
---

# Скилл: Design Motion

## Установка
```bash
npm install gsap @gsap/react
npm i lenis
```
React Bits — только поштучно, нужный компонент:
```bash
npx shadcn@latest add @react-bits/<Component>-TS-TW
```
или через MCP-реестр в `components.json`:
```json
"registries": { "@react-bits": "https://reactbits.dev/r/{name}.json" }
```

## GSAP в React
- Только в клиентских компонентах (`"use client"`).
- Всегда `useGSAP()` со `scope` — анимации автоматически чистятся при размонтировании.
```tsx
const container = useRef<HTMLDivElement>(null);
useGSAP(() => {
  gsap.from(".reveal", { y: 40, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out" });
}, { scope: container });
```
- Плагины регистрируем один раз: `gsap.registerPlugin(ScrollTrigger, useGSAP)`.

## Lenis + ScrollTrigger
- Один провайдер на всё приложение (в `layout`).
- Импортировать `lenis/dist/lenis.css`.
- Синхронизация:
```ts
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

## Правила движения
- Анимация подчёркивает главное, а не отвлекает. Одна «вау»-сцена на страницу максимум (обычно — первый экран).
- Длительности: микроанимации 150–250 мс, появление секций 600–900 мс.
- Анимируем только `transform` и `opacity`.
- `prefers-reduced-motion: reduce` → отключаем Lenis и большие анимации, оставляем мгновенные состояния.
- Кнопка заявки и форма никогда не скрыты анимацией и доступны сразу.
- На мобильном — облегчённые версии эффектов, без тяжёлого 3D.

## Референсы
motionsites.ai (3D), 60fps.design (микроанимации), CTA Gallery (кнопки).
