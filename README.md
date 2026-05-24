# Resonance — youth music platform (MVP)

Next.js 14 + TypeScript + Tailwind. Платформа открытия молодых независимых артистов.

## Установка и запуск

```bash
npm install
npm run dev      # http://localhost:3000
```

Прод-сборка:

```bash
npm run build
npm start
```

## Структура

- `app/` — App Router страницы (главная, discover, artists, library, upload)
- `components/` — Sidebar, Player, TrackCard, TrackRow, PlayerContext
- `lib/data.ts` — моковые данные (треки, артисты, плейлисты)

## Что внутри MVP

- Каталог треков с обложками и плейером (UI-only, без аудио-движка)
- Страницы артистов с биографией и дискографией
- Сохранённые плейлисты в библиотеке
- Форма загрузки трека для артистов
