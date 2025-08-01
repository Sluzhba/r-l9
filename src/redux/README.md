# Документація архітектури Redux

## Структура Redux

```
src/redux/
├── store.ts          # Конфігурація store
├── hooks.ts          # Типізовані хуки
├── actions.ts        # Експорт всіх дій
├── selectors.ts      # Селектори для стану
├── index.ts          # Головний файл експорту
└── slices/
    ├── usersSlice.ts     # Стан користувачів (з асинхронними операціями)
    ├── themeSlice.ts     # Стан теми
    └── authSlice.ts      # Стан автентифікації
```

## Слайси (Slices)

### 1. usersSlice.ts
**Стан:** Список користувачів з підтримкою асинхронних операцій
**Синхронні дії:**
- `addUser(user)` - додати користувача
- `removeUser(id)` - видалити користувача
- `updateUser(user)` - оновити користувача
- `clearError()` - очистити помилки

**Асинхронні дії (createAsyncThunk):**
- `fetchUsers()` - завантажити список користувачів з API
- `createUser(userData)` - створити нового користувача через API
- `updateUserAsync(user)` - оновити користувача через API
- `deleteUser(userId)` - видалити користувача через API

**Стани асинхронних операцій:**
- `loading: boolean` - індикатор завантаження
- `error: string | null` - повідомлення про помилку

### 2. themeSlice.ts
**Стан:** Налаштування теми (режим, кольори)
**Дії:**
- `toggleTheme()` - перемкнути світлу/темну тему
- `updateThemeColors({primary, secondary})` - оновити кольори
- `setTheme(theme)` - встановити повну тему

### 3. authSlice.ts
**Стан:** Поточний користувач та статус автентифікації
**Дії:**
- `setCurrentUser(user)` - встановити поточного користувача
- `logout()` - вийти з системи

## Використання в компонентах

### Імпорт:
```typescript
import { 
  useAppSelector, 
  useAppDispatch, 
  fetchUsers, 
  createUser, 
  selectUsers, 
  selectUsersLoading, 
  selectUsersError 
} from '../redux';
```

### Отримання даних:
```typescript
const users = useAppSelector(selectUsers);
const loading = useAppSelector(selectUsersLoading);
const error = useAppSelector(selectUsersError);
const theme = useAppSelector(selectTheme);
```

### Диспетчинг дій:
```typescript
const dispatch = useAppDispatch();

// Синхронні дії
dispatch(addUser(newUser));
dispatch(toggleTheme());

// Асинхронні дії
dispatch(fetchUsers());
dispatch(createUser({ name: 'Іван', email: 'ivan@example.com', role: 'user' }));
```

### Обробка асинхронних станів:
```typescript
const UsersList = () => {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const loading = useAppSelector(selectUsersLoading);
  const error = useAppSelector(selectUsersError);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <div>Завантаження...</div>;
  if (error) return <div>Помилка: {error}</div>;

  return (
    <div>
      {users.map(user => <UserCard key={user.id} user={user} />)}
    </div>
  );
};
```

## Асинхронні операції з createAsyncThunk

### Структура асинхронної дії:
```typescript
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      // Симуляція API запиту
      await new Promise(resolve => setTimeout(resolve, 1000));
      return userData; // fulfilled
    } catch (error) {
      return rejectWithValue('Помилка завантаження'); // rejected
    }
  }
);
```

### Обробка в extraReducers:
```typescript
extraReducers: (builder) => {
  builder
    .addCase(fetchUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.users = action.payload;
    })
    .addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
}
```

## Міграція з Context API

### Було (Context):
```typescript
const { users, addUser, theme } = useAppContext();
```

### Стало (Redux):
```typescript
const users = useAppSelector(selectUsers);
const theme = useAppSelector(selectTheme);
const dispatch = useAppDispatch();
dispatch(addUser(user));
```

## Переваги Redux з асинхронними операціями:

1. **Передбачуваність** - стан змінюється тільки через дії
2. **Відлагодження** - Redux DevTools для відстеження змін
3. **Масштабованість** - легко додавати нові слайси
4. **Тестованість** - редюсери - чисті функції
5. **Подорож у часі** - можливість скасовувати/повторювати дії
6. **Обробка асинхронності** - вбудована підтримка pending/fulfilled/rejected станів
7. **Централізоване управління помилками** - всі помилки API в одному місці
8. **Індикатори завантаження** - автоматичне управління станами завантаження

## Найкращі практики:

1. **Використовуйте createAsyncThunk** для API викликів
2. **Обробляйте всі три стани** асинхронних операцій (pending, fulfilled, rejected)
3. **Очищайте помилки** через певний час або при нових запитах
4. **Використовуйте селектори** для отримання даних зі стану
5. **Типізуйте все** - використовуйте TypeScript для безпеки типів
