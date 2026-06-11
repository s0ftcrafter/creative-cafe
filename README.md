# Creative Gulistan - Ресторан восточной кухни

Современный сайт для ресторана Creative Gulistan, разработанный на React + Vite.

## Технологии

- **React 19** - UI библиотека
- **Vite 8** - сборщик
- **React Router 7** - маршрутизация
- **Framer Motion** - анимации
- **Netlify** - хостинг

## Локальная разработка

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр продакшен-сборки
npm run preview

# Проверка кода
npm run lint
```

## Деплой на Netlify

### Автоматический деплой (рекомендуется)

1. Подключите репозиторий к Netlify
2. Netlify автоматически определит настройки из `netlify.toml`
3. Каждый push в main ветку запустит деплой

### Ручной деплой

```bash
# Установите Netlify CLI
npm install -g netlify-cli

# Авторизуйтесь
netlify login

# Деплой
netlify deploy --prod
```

## Структура проекта

```
├── public/
│   ├── images/          # Изображения (см. images/README.md)
│   ├── favicon.svg      # Иконка сайта
│   ├── icons.svg        # SVG-спрайт иконок
│   ├── robots.txt       # Для поисковых роботов
│   ├── sitemap.xml      # Карта сайта
│   └── _redirects       # Редиректы для SPA
├── src/
│   ├── components/      # Переиспользуемые компоненты
│   ├── pages/           # Страницы приложения
│   ├── assets/          # Статические ресурсы
│   └── App.jsx          # Главный компонент
├── netlify.toml         # Конфигурация Netlify
└── vite.config.js       # Конфигурация Vite
```

## Изображения

Перед деплоем добавьте изображения в папку `public/images/`.
Подробные инструкции в файле `public/images/README.md`.

## После деплоя

После первого деплоя обновите URL в файлах:
- `public/sitemap.xml` - замените `creative-gulistan.netlify.app` на реальный домен
- `public/robots.txt` - замените URL карты сайта
