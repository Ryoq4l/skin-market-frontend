# Frontend Review — marketplace-web

Документ для ревью: что реализовано во фронтенде маркетплейса скинов, как устроено и что осталось.
(Учебный гайд по хукам/компонентам с заданиями лежит в корне проекта — `FRONTEND_GUIDE.md`.)

## Стек и запуск

- React 19, TypeScript, Vite 8, Tailwind CSS 4, react-router-dom 7, axios
- Запуск: `npm run dev` → `http://localhost:5173`
- Vite проксирует `/api` → `http://localhost:8080` (gateway)
- Сборка: `npm run build`, линт: `npm run lint`

---

## Что реализовано

### Аутентификация
- Вход через Steam: редирект на `http://localhost:8080/oauth2/authorization/steam` (OAuth-флоу на бэкенде, JWT в httpOnly-cookie).
- `AuthProvider` (`hooks/useAuth.tsx`) при старте вызывает `GET /auth/me` + `GET /wallets/user` и хранит `user { id, steamId, role, balance }` в общем контексте.
- Выход: клик по аватару → «Выйти» → `POST /auth/logout` (бэкенд отзывает refresh-токен и удаляет cookie) → `refetch()` → состояние сбрасывается без перезагрузки.
- Роут-гарда нет: страницы доступны всегда, но действия, требующие логина, показывают предупреждение / ошибку.

### Каталог (`/`, `/buy` → `CatalogPage`)
- Сетка карточек (5 колонок на `lg+`, адаптив 2/3/4/5).
- Бесконечная прокрутка (`useInfiniteScroll`, `IntersectionObserver` на последней карточке, страница 20, дедупликация по id).
- Панель фильтров слева (`aside w-60`, sticky):
  - поиск по названию (дебаунс 300 мс);
  - оружие (64 значения);
  - редкость (8 значений);
  - цена «от / до»;
  - сортировка: сначала новые / цена ↑ / цена ↓;
  - «Сбросить» и счётчик «Найдено: N».
- Фильтрация серверная: `GET /items?page&size&search&weapon&rarity&minPrice&maxPrice&sort` (`CatalogFilters` → `getCatalogPage`).
- При смене фильтров `CatalogGrid` пересоздаётся через `key={filterKey}` — сброс пагинации и состояния.

### Страница товара (`/buy/:id` → `ProductPage`)
- Данные: `getCatalogPage(0, 100)` → поиск лота по id.
- Отображение: картинка, градиентная шкала износа (`float`), тип, редкость (цвет из `rarityStyles`), износ, StatTrak/Souvenir-пометки, цена, «Online/Offline» продавца, float + pattern.
- «Buy Now»: проверка логина и баланса → `POST /orders/buy` → `refreshBalance()` → сообщение об успехе.
- «Add to Cart» / «In Cart»: `addItem` из `useCart`, `isInCart`.
- «You might also like»: 8 карточек из каталога.

### Корзина (`/cart` → `CartPage`)
- Состояние в `CartProvider` (`hooks/useCart.tsx`), персист в `localStorage` (`marketplace_cart`).
- Список товаров (картинка, оружие, название, цена), удаление по одному, «Очистить», итоговая сумма.
- Бейдж количества на иконке в шапке.
- Оформление: проверки (залогинен, хватает баланса) → `POST /orders/buy-multiple` (массив id) → очистка корзины → `refreshBalance()` → переход в `/sell`.
- Пустое состояние со ссылкой в каталог.

### Инвентарь (`/sell` → `InventoryPage`)
- `GET /inventory/my` → карточки (маппинг `userItemId → id`, `name → title`, `buyoutPrice → price`), на карточке подпись «Выкуп».
- Выбор предметов кликом по карточке (подсветка + галочка), «Выбрать все» / «Снять выделение».
- Сортировка: по умолчанию / цена ↓ / цена ↑.
- Панель продажи справа (`aside w-60`, sticky): «Выбрано N шт.», «Сумма выкупа», кнопка «Продать выбранное (N)».
- Продажа: для каждого выбранного — `POST /orders/sell` → `refreshBalance()` → `loadInventory()` (выделение чистится от проданных). Ошибка показывается в панели, инвентарь/баланс всё равно перезагружаются.

### Шапка (`Header`)
- Sticky, стеклянная: `bg-[#060d18]/75 backdrop-blur-xl border-b border-white/5`.
- Логотип, навигация (Sell Skins / Buy Skins / FAQ), иконка корзины с бейджем.
- Залогинен: баланс (кликабельный текст) → дропдаун «Пополнить» / «Снять» с вводом суммы → `deposit`/`withdraw` → `refreshBalance()`; аватар → дропдаун с Steam ID и «Выйти».
- Не залогинен: кнопка «Sign In».
- Дропдауны закрываются по клику вне (`mousedown` listener + refs).

### Оформление и каркас
- `Footer`: 4 колонки (бренд, маркетплейс, помощь, документы), нижняя полоса с копирайтом; прижат к низу (`flex-col` + `main.flex-1`).
- `PageBackground`: фиксированный фон — почти чёрная база `#010207` + глубокие тёмно-синие `radial-gradient` пятна + виньетка.
- Тёмно-синяя палитра: поверхности `#060d18` / `#0a1626`, границы `#12233a`, текст `#c7d5e0`/`#9fb3c8`/`#8f98a0`, акценты `#1a9fff`/`#47bfff`/`#66c0f4`.
- `TiltCard`: 3D-наклон карточки за курсором (perspective rotateX/rotateY + scale 1.05).
- Бегущая строка длинного названия на карточке при наведении (CSS-анимация `.scroll-content`, класс `group`).

---

## Архитектура

```
src/
├── api/         # axios-клиент (baseURL /api/v1, withCredentials) + типизированные функции по доменам
├── components/  # Header, Footer, Card, TiltCard, Button, PageBackground
├── hooks/       # useAuth (контекст), useCart (контекст + localStorage), useInfiniteScroll
├── map/         # DTO бэкенда → пропсы карточки
├── pages/       # CatalogPage, ProductPage, InventoryPage, CartPage
├── types/       # ListingCardProps, BackendListing
├── utils/       # rarityStyles (цвета/градиенты редкости)
├── App.tsx      # AuthProvider + CartProvider + маршруты
└── main.tsx     # BrowserRouter
```

Принципы:
- компоненты не делают HTTP напрямую — только через `api/*`;
- общее состояние (пользователь/баланс, корзина) — в контекстах, локальное — в `useState` страниц;
- API-ошибки обрабатываются в местах вызова: `err?.response?.data?.message || 'запасной текст'`;
- типизация пропсов и ответов API через `interface`/`type`.

### Ключевые решения

| Решение | Зачем |
|---|---|
| `useAuth` через Context, а не локальный хук | раньше у каждого компонента была своя копия `user` — `refreshBalance()` на странице не обновлял баланс в шапке; теперь состояние общее |
| `useCart` в localStorage | корзина переживает перезагрузку и не требует серверного API |
| `key={filterKey}` на `CatalogGrid` | у `useInfiniteScroll` нет reset — пересоздание компонента сбрасывает страницу/items/hasMore |
| `withCredentials: true` в axios | JWT хранится в httpOnly-cookie `jwt`, а не в заголовке |
| `dealId: crypto.randomUUID()` в `withdraw` | wallet-сервис требует `@NotNull dealId`, фронт генерирует его сам |
| `relative z-10` у `main`/`Footer` | фон `PageBackground` — `fixed z-0`, контент должен быть выше |

### Интеграция с бэкендом (через gateway `/api/v1`)

| Метод | Эндпоинт | Где используется |
|---|---|---|
| GET | `/auth/me` | `useAuth.checkAuth` |
| POST | `/auth/logout` | `Header.handleLogout` |
| GET | `/wallets/user` | `useAuth` (баланс), `refreshBalance` |
| POST | `/wallets/user/deposit` | `Header` (пополнить) |
| POST | `/wallets/user/withdraw` | `Header` (снять) |
| GET | `/items` (+ фильтры) | `CatalogPage`, `ProductPage` |
| GET | `/inventory/my` | `InventoryPage` |
| POST | `/orders/buy` | `ProductPage` (Buy Now) |
| POST | `/orders/buy-multiple` | `CartPage` (оформить заказ) |
| POST | `/orders/sell` | `InventoryPage` (продать выбранное) |

---

## Обработка ошибок и крайние случаи

- 401 на `/auth/me` → `getCurrentUser()` возвращает `null` → `user = null` → шапка показывает «Sign In» (без ошибок в консоли как исключение).
- Ошибка кошелька при `checkAuth` не ломает вход: баланс остаётся `0` (`try/catch` + `console.warn`).
- Оформление корзины: проверка «не залогинен» / «недостаточно средств» до запроса; ошибка бэкенда выводится текстом.
- Продажа в инвентаре: ошибка на одном из предметов прерывает цикл, текст ошибки показывается в панели, инвентарь и баланс перезагружаются (часть предметов может уже продаться).
- Поиск с дебаунсом — не шлём запрос на каждый символ.
- Клик вне дропдаунов (баланс/профиль) закрывает их.
- `useInfiniteScroll`: guard `isLoadingRef` от двойной загрузки, дедупликация по `id` в двух местах, `hasMore = !data.last`.
- Пустые состояния: «Ничего не найдено» (каталог), «Корзина пуста» (корзина), «Inventory is empty» (инвентарь).
- Состояния загрузки: спиннеры на каталоге/инвентаре/товаре/шапке.

---

## Известные ограничения и TODO

1. **`ProductPage.fetchProduct` ищет лот среди первых 100 позиций каталога** (`getCatalogPage(0, 100)`). Для лотов дальше первой сотни страница покажет «Item not found». Нужен `GET /items/{id}` (эндпоинт на бэкенде уже есть).
2. **Моковые поля на странице товара**: `float`, `patternNumber`, `sellerOnline` генерируются случайно; износ парсится из названия скина. Бэкенд этих данных не отдаёт.
3. **Корзина только клиентская** (`localStorage`): если лот купили до оформления, `buy-multiple` вернёт 409 и заказ не оформится целиком.
4. **Нет авто-refresh JWT**: при 401 пользователь просто разлогинивается (access-токен сейчас живёт 7 дней).
5. **Продажа в инвентаре последовательная** (N запросов `/orders/sell` на N предметов), без частичного отката.
6. **`tradeLink`** приходит в `/auth/me`, но в `User` не сохраняется и в UI не используется.
7. **FAQ** — заглушка «Page under construction».
8. **Смешанные языки интерфейса**: навигация/карточки на английском, дропдауны/корзина/инвентарь — на русском.
9. **`services/walletService.ts`** — реэкспорт из `api/wallet.ts` (оставлен для обратной совместимости импортов).
10. **Нет тестов** (frontend).

---

## Чек-лист для ревьюера

1. `npm run dev` → открыть `http://localhost:5173`.
2. Каталог: применить фильтры (оружие/редкость/цена/поиск), проверить «Найдено» и бесконечную прокрутку.
3. Войти через Steam → в шапке появляется баланс и аватар.
4. Пополнить баланс через дропдаун → цифра меняется сразу.
5. Открыть товар → «Add to Cart» → счётчик корзины увеличился → `/cart` → «Оформить заказ» → предмет в `/sell`, баланс уменьшился.
6. В инвентаре: выбрать один/несколько/все, отсортировать, «Продать выбранное» → предмет исчез, баланс вырос.
7. Аватар → «Выйти» → снова «Sign In», `/sell` показывает «Unauthorized».
8. Проверить `npm run build` (TypeScript-сборка без ошибок).
