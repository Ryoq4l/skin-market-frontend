# marketplace-web

Веб-интерфейс маркетплейса скинов CS2 на React 19 + TypeScript + Vite 8 + Tailwind CSS 4.

## Страницы

| Маршрут | Страница | Описание |
|---|---|---|
| `/`, `/buy` | `CatalogPage` | Каталог с фильтрами, сортировкой и бесконечным скроллом |
| `/buy/:id` | `ProductPage` | Страница товара (открывается и по прямому URL) |
| `/sell` | `InventoryPage` | Инвентарь пользователя с выбором и продажей предметов |
| `/cart` | `CartPage` | Корзина и пакетное оформление заказа |
| `/about` | `AboutPage` | Описание сервиса, механики и безопасности |
| `/faq` | редирект | Перенаправляет на `/about` |

## Возможности

- Вход через Steam, профиль и баланс в шапке (пополнение/снятие).
- Каталог: поиск, фильтры по оружию, редкости, цене и износу (двойной слайдер float + пресеты FN/MW/FT/WW/BS), сортировка Relevance / Newest / Price.
- Карточки скинов с редкостью и степенью износа; клик открывает строгое модальное окно товара с покупкой и добавлением в корзину.
- Инвентарь: мультивыбор, сортировка, продажа выбранных предметов системе.
- История сделок в дропдауне под аватаром (Steam ID, список сделок, выход).
- Тёмная графитово-бордовая тема, шрифт Roboto, каллиграфический логотип Great Vibes.

## Стек

React 19, TypeScript 6, Vite 8, Tailwind CSS 4, react-router-dom 7, axios, `@fontsource-variable/roboto`, `@fontsource-variable/bodoni-moda` (фолбэк для логотипа; основной шрифт логотипа — Circe Contrast, если он установлен в системе).

## API

Vite-прокси направляет `/api` на Gateway `http://localhost:8080`. Используются:

- `GET /api/v1/items`, `GET /api/v1/items/{id}` — каталог и товар;
- `GET /api/v1/inventory/my` — инвентарь;
- `POST /api/v1/orders/buy`, `buy-multiple`, `sell`, `GET /api/v1/orders/history` — заказы и история сделок;
- `GET /api/v1/wallets/user`, `POST /api/v1/wallets/user/deposit`, `withdraw` — баланс;
- `GET /api/v1/auth/me`, `POST /api/v1/auth/logout` — сессия.

## Структура `src/`

```
├── api/         # axios, auth, catalog, inventory, orders, wallet, errors
├── components/  # Header, Footer, Card, TiltCard, Button, DualRangeSlider,
│                # PageBackground, ProductDetails, ProductModal
├── hooks/       # useAuth, useCart, useInfiniteScroll, useProductModal
├── map/         # ListingPropsMap, InventoryMapper
├── pages/       # CatalogPage, ProductPage, InventoryPage, CartPage, AboutPage
├── types/       # listing.ts
└── utils/       # rarityStyles.ts, wear.ts
```

## Запуск

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
npm run lint
```
