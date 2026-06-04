# БезСайта.рф / SiteLess

Next.js 15 + TypeScript + Tailwind CSS v4 + shadcn/ui проект для поиска компаний и ИП из 2GIS, у которых нет сайта.

## Что уже реализовано

- главный экран поиска по городу, категории и радиусу
- Server Actions для запуска поиска
- интеграционный слой под официальный 2GIS Places API с fallback на локальный demo dataset
- страница результатов со статистикой, hot categories, статусами компаний и экспортом в CSV/XLSX
- локальное сохранение последних поисков в `localStorage`
- адаптивный интерфейс и SEO-метаданные

## Быстрый старт

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

## Настройка 2GIS API

1. Скопируйте `.env.example` в `.env.local`
2. Укажите `DGIS_API_KEY`
3. При необходимости расширьте справочник координат в [src/lib/constants.ts](/d:/ПарсерКомпан/src/lib/constants.ts)

Если ключ не задан или API не отвечает, приложение использует демо-данные из [src/data/mock-businesses.ts](/d:/ПарсерКомпан/src/data/mock-businesses.ts), чтобы интерфейс и бизнес-логика оставались рабочими.

## Структура

- `src/app` - App Router страницы, layout и server actions
- `src/components` - UI и продуктовые компоненты
- `src/lib` - интеграции, вычисления и утилиты
- `src/types` - доменные типы
- `src/data` - временный mock dataset
