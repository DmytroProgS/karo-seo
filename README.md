# karo-seo — багатосторінковий сайт KARO PRO

Статичний сайт (HTML5 + CSS, без фреймворків) для послуг з Entrümpelung / Haushaltsauflösung
у регіоні Lorsch — Kreis Bergstraße. Німецька мова, структура під локальне SEO.

## Структура

```
index.html                          Головна (повторює дизайн лендінгу)
leistungen/                         Хаб послуг
├─ entruempelung/                   Entrümpelung
├─ haushaltsaufloesung/             Haushaltsauflösung
├─ messie-raeumung/                 Messie-Räumung
├─ geschaeftsaufloesung/            Büro- & Geschäftsauflösung
├─ sperrmuell-schrottentsorgung/    Sperrmüll & Schrott
├─ umzug/                           Umzug
└─ endreinigung/                    Endreinigung

entruempelung-bensheim/             Регіональні сторінки
entruempelung-heppenheim/
entruempelung-viernheim/
entruempelung-weinheim/
entruempelung-worms/

impressum/  datenschutz/            Юридичні сторінки (noindex, шаблон-заглушка)

css/style.css                       Усі стилі
js/main.js                          Мобільне меню, дропдаун, галерея
images/                             Фото (див. нижче)
sitemap.xml  robots.txt
```

Кожна сторінка самодостатня: без збірки, без залежностей, відкривається подвійним кліком.

## Що зроблено для SEO

- Унікальні `<title>` (≤ 60 симв.) та `meta description` (≤ 160 симв.) на кожній сторінці
- Один `<h1>` на сторінку, послідовна ієрархія H2/H3
- `<link rel="canonical">` з чистими URL (`/entruempelung/`), Open Graph, `lang="de"`
- Schema.org JSON-LD: `MovingCompany` (головна), `Service`, `FAQPage`, `BreadcrumbList`, `ItemList`
- Хлібні крихти, перелінковка: хаб → послуги → міста → назад
- `sitemap.xml` + `robots.txt`

## Перед запуском обов'язково замінити

| Що | Поточне значення (заглушка) |
|---|---|
| Телефон | `+49 176 12345678` / `tel:+4917612345678` |
| WhatsApp | `https://wa.me/4917612345678` |
| E-mail | `info@karopro-entruempelung.de` |
| Домен у canonical/OG/sitemap | `https://www.karopro-entruempelung.de` |
| Impressum і Datenschutz | текст-заглушка — потрібні реальні юридичні дані |
| Форма | зараз демо-режим (`data-demo-form` у `js/main.js`), потрібен реальний endpoint |

Заміна телефону в усіх файлах одразу (PowerShell, з кореня проєкту):

```powershell
Get-ChildItem -Recurse -Filter *.html | ForEach-Object {
  (Get-Content $_.FullName -Raw) `
    -replace '\+49 176 12345678', '+49 XXX XXXXXXX' `
    -replace '4917612345678', '49XXXXXXXXXX' |
  Set-Content $_.FullName -Encoding utf8
}
```

## Зображення

Папка `images/` порожня. Поки файлу немає, автоматично підставляється `images/placeholder.svg`
(атрибут `onerror` на `<img>`) — верстка не ламається. Потрібні файли (`.jpg`, ~1600×1200):

```
hero.jpg                         галерея: galerie-1.jpg … galerie-9.jpg
entruempelung.jpg / -2.jpg       міста: stadt-bensheim.jpg / -2.jpg
haushaltsaufloesung.jpg / -2.jpg        stadt-heppenheim.jpg / -2.jpg
messie-raeumung.jpg / -2.jpg            stadt-viernheim.jpg / -2.jpg
geschaeftsaufloesung.jpg / -2.jpg       stadt-weinheim.jpg / -2.jpg
sperrmuell.jpg / -2.jpg                 stadt-worms.jpg / -2.jpg
umzug.jpg / -2.jpg
endreinigung.jpg / -2.jpg
```

Після додавання фото атрибут `onerror` можна прибрати.

## Локальний перегляд

Подвійний клік по `index.html` працює. Для перевірки чистих URL і canonical краще підняти сервер:

```powershell
npx serve .        # або: python -m http.server 8000
```

## Публікація

Внутрішні посилання мають вигляд `../entruempelung/index.html` — це працює і локально, і на сервері.
Canonical при цьому вказує на чистий URL `/entruempelung/`. Якщо хочете, щоб і посилання були чистими,
приберіть `index.html` з href після заливки на хостинг:

```powershell
Get-ChildItem -Recurse -Filter *.html | ForEach-Object {
  (Get-Content $_.FullName -Raw) -replace '/index\.html"', '/"' | Set-Content $_.FullName -Encoding utf8
}
```

## Підтримка шаблону

Шапка та підвал продубльовані в кожному файлі (звичайна практика для статичного сайту без збірки).
Для змін у навігації правте всі файли разом (пошук-заміна) або підключіть SSG (Eleventy, Astro),
якщо сторінок стане більше.
