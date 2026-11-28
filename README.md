<div align="center">

# 🌷 Lumera Flowers

**Сайт цветочной мастерской в Алматы: каталог букетов, конструктор и корзина с доставкой**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&logo=svg&logoColor=black)

[**Открыть сайт →**](https://USERNAME.github.io/lumera-flowers/)

<img src="assets/hero.png" alt="Главный экран Lumera Flowers" width="100%">

</div>

## О проекте

Lumera — вымышленная цветочная мастерская из Алматы. Мы работали с этой компанией в курсе Accounting & Financial Management в AITU, а потом я решил сделать для неё полноценный сайт.

Сайт написан на чистых HTML, CSS и JavaScript, без фреймворков и библиотек. Картинки букетов тоже не фотографии: их рисует скрипт в SVG, поэтому у каждого букета свой вид, а весь проект весит меньше 60 КБ.

## Что умеет сайт

- **Каталог из 12 букетов** — фильтр по категориям (розы, пионы, тюльпаны, в коробке), поиск и сортировка по цене
- **Конструктор букета** — выбираешь цветы, количество и упаковку, а картинка и цена меняются сразу
- **Корзина** — можно менять количество, выбрать район Алматы, бесплатная доставка от 25 000 ₸ считается сама
- **Оформление заказа** — имя, телефон, адрес, дата и время доставки
- **Корзина не теряется** после перезагрузки страницы (localStorage)
- **Адаптивная вёрстка** — нормально смотрится и на компьютере, и на телефоне
- **Тёмная тема** подхватывается из настроек системы

## Скриншоты

| Каталог | Конструктор букета |
|:---:|:---:|
| <img src="assets/catalog.png" alt="Каталог"> | <img src="assets/builder.png" alt="Конструктор букета"> |

<p align="center">
  <img src="assets/mobile.png" alt="Мобильная версия" width="300">
  <br><sub>Мобильная версия</sub>
</p>

## Как запустить

Ничего устанавливать не нужно:

```bash
git clone https://github.com/USERNAME/lumera-flowers.git
cd lumera-flowers
open index.html        # на Windows: start index.html
```

Или просто скачай репозиторий архивом и открой `index.html` в браузере.

## Структура

```
lumera-flowers/
├── index.html    # разметка страницы
├── style.css     # стили, адаптив, тёмная тема
├── script.js     # каталог, конструктор, корзина, рисование букетов
└── assets/       # скриншоты для README
```

## Как это устроено

- Товары, цветы, упаковки и зоны доставки хранятся в массивах в начале `script.js`. Чтобы добавить букет, достаточно дописать одну строку в `PRODUCTS`.
- Функция `bouquet()` собирает SVG-букет из цветов (роза, пион, тюльпан, ромашка) и упаковки. Цветы раскладываются по спирали, а генератор случайных чисел с seed даёт каждому букету одинаковый вид при каждой загрузке.
- Цена в конструкторе: количество × средняя цена выбранных цветов + упаковка + открытка (500 ₸).

## Автор

**Аян Мендыбаев** — студент IT Management, Astana IT University

[![Telegram](https://img.shields.io/badge/Telegram-@ecsood-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/ecsood)

---

<sub>Учебный проект. Lumera — вымышленная компания, адрес и телефон на сайте условные, заказы никуда не отправляются.</sub>
