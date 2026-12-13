# Спроси у Акаши — статичний сайт на Eleventy + Pages CMS

Сайт збирається за допомогою [Eleventy (11ty)](https://www.11ty.dev/) та автоматично публікується на **GitHub Pages** через GitHub Actions. Редагування всього контенту без змін у коді працює через **Pages CMS** (`.pages.yml`).

## Як редагувати контент через CMS

1. Перейдіть на [app.pagescms.org](https://app.pagescms.org) та увійдіть через ваш акаунт GitHub.
2. Виберіть репозиторій `koliiy/sprosiuakashi`.
3. Редагуйте будь-який розділ:
   - **Статті бази знань** (`src/articles/*.md`) — можна змінювати існуючі або створювати нові статті;
   - **Головна сторінка** (`src/_data/home.json`) — тексти, кейси, відгуки, формати, FAQ;
   - **Отзывы / Стоимость / Онлайн-расчёт / Політика / 404 / Глобальні налаштування**.
4. Натисніть **Save** — Pages CMS створить коміт у гілку `main`, а GitHub Actions автоматично перезбере сайт і оновить `www.sprosiuakashi.com` приблизно за 30–60 секунд.

## Початкове підключення GitHub Pages (один раз після push)

1. Запуште зміни у гілку `main` репозиторію `koliiy/sprosiuakashi`.
2. Відкрийте **Settings → Pages** на GitHub.
3. У полі **Source** виберіть **GitHub Actions** (замість *Deploy from a branch*).
4. Переконайтеся, що у полі **Custom domain** вказано `www.sprosiuakashi.com` (файл `CNAME` уже додано у `src/public/CNAME`).

## Локальна розробка

```bash
npm install
npm run dev     # локальний перегляд з автооновленням
npm run build   # фінальна збірка в папку _site/
```
