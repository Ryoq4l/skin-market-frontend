# marketplace-web (фронтенд)

Веб-интерфейс маркетплейса скинов CS на React. Это **основной/актуальный** фронтенд (репозиторий `frontend/marketplace-web`).

> В корне локальной папки `marketplace` есть ещё одна папка `marketplace-web` — более ранняя итерация (на axios, каталог-заглушка). Актуальный — этот.

## Стек

- React 19, TypeScript 6
- Vite 8, Tailwind CSS 4
- react-router-dom 7
- axios (в зависимостях, но фактически используется `fetch`)

## Страницы (маршруты)

| Маршрут | Страница | Описание |
|---|---|---|
| `/`, `/buy` | `CatalogPage` | Каталог скинов с бесконечным скроллом |
| `/buy/:id` | `ProductPage` | Карточка товара + покупка |
| `/sell` | `InventoryPage` | Инвентарь пользователя + кнопка «Sell» |
| `/faq` | заглушка | Under construction |

## Взаимодействие с бэкендом

Vite-прокси (`vite.config.ts`) перенаправляет `/api` на Gateway:

```ts
'/api': { target: 'http://localhost:8080', changeOrigin: true }
```

Вход через Steam — редирект на `http://localhost:8080/oauth2/authorization/steam` (см. `Header.tsx`).

Используемые эндпоинты:
- `GET /api/v1/items?page=&size=` — каталог (`CatalogPage`, `ProductPage`).
- `GET /api/v1/inventory/my` — инвентарь (`InventoryPage`, с `credentials: include`).
- `GET /api/v1/auth/me` — текущий пользователь (`useAuth`).
- `GET /api/v1/wallets/user` — баланс (`walletService`).
- `POST /api/v1/wallets/user/withdraw` — списание при покупке.
- `POST /api/v1/wallets/user/deposit` — пополнение.

## Структура `src/`

```
├── components/   # Card, Button, Header, TiltCard
├── hooks/        # useAuth (auth + баланс), useInfiniteScroll
├── map/          # ListingPropsMap, InventoryMapper (бэкенд → UI-пропсы)
├── pages/        # CatalogPage, ProductPage, InventoryPage
├── services/     # walletService (getWallet/withdraw/deposit)
├── types/        # listing.ts (BackendListing, ListingCardProps)
├── utils/        # rarityStyles.ts (цвета редкости)
├── App.tsx       # маршруты
└── main.tsx      # точка входа (BrowserRouter)
```

## Запуск

```bash
npm install
npm run dev     # http://localhost:5173
```

Сборка: `npm run build`, превью — `npm run preview`, линт — `npm run lint`.

## Особенности и TODO

- `axios` объявлен в зависимостях, но код использует `fetch`.
- `ProductPage` генерирует `float`, `patternNumber`, `sellerOnline` **рандомно** (заглушки), т.к. бэкенд их не отдаёт.
- Покупка (`handleBuyNow`) — просто `withdraw` из кошелька; полноценный `order-service` (hold/reserve) не задействован.
- Кнопка «Sell» в инвентаре — TODO (`POST /api/v1/inventory/{id}/sell`).
- «Add to Cart» — TODO (корзина не реализована).
