## Запуск

Из папки `Home/home-prac-5` выполните:

```bash
npm install
npm run dev
```

Задачи и тема сохраняются в `localStorage` браузера.

## В проекте

- Задачи хранятся через `useReducer`, `TasksContext` и `TasksDispatchContext`.
- Хуки `useTasks` и `useTasksDispatch` проверяют наличие Provider.
- Список использует `React.memo`, `useCallback`, `useMemo` и поиск с debounce.
- Тема и вход пользователя передаются через Context.
- `/admin` — защищённый маршрут, корзина использует Context и `useReducer`.
- `usePrevious` показывает предыдущее значение счётчика.
