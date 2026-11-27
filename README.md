# Digital House (ЛР №10, a11y / WCAG)

Обеспечение веб-доступности ключевых компонентов интернет-магазина Digital House. Вариант 3.

## Что сделано

1. **Модальное окно быстрого просмотра** (`QuickViewModal`):
   - `role="dialog"`, `aria-modal="true"`, `aria-labelledby` / `aria-describedby`
   - закрытие по **Esc** и клику по подложке
   - **focus trap** (Tab / Shift+Tab не уходит из модалки)
   - возврат фокуса на кнопку открытия после закрытия
2. **Контраст цен** на карточках: цвет `#0a3d62` на белом (≥ WCAG AA 4.5:1).
3. **Навигация / семантика**: skip-link, `<main>`, `aria-label` у иконок и навигации, осмысленные `alt`.

## Запуск

```bash
npm install
npm run dev
```

Открой http://localhost:3000/products — кнопка «Быстрый просмотр» на карточке товара.

## Проверка a11y

- Axe DevTools / Lighthouse Accessibility на `/products` (до/после).
- Клавиатура: Tab по каталогу → «Быстрый просмотр» → Tab внутри модалки → Esc.
