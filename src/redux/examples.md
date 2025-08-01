# Приклади використання асинхронних операцій Redux

## 1. Завантаження користувачів при завантаженні компонента

```typescript
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector, fetchUsers, selectUsers, selectUsersLoading, selectUsersError } from '../redux';

const UsersList: React.FC = () => {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const loading = useAppSelector(selectUsersLoading);
  const error = useAppSelector(selectUsersError);

  useEffect(() => {
    // Завантажуємо користувачів при монтуванні компонента
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) {
    return <div>Завантаження користувачів...</div>;
  }

  if (error) {
    return <div>Помилка: {error}</div>;
  }

  return (
    <div>
      <h2>Користувачі ({users.length})</h2>
      {users.map(user => (
        <div key={user.id}>{user.name} - {user.email}</div>
      ))}
    </div>
  );
};
```

## 2. Створення нового користувача

```typescript
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector, createUser, selectUsersLoading } from '../redux';

const CreateUserForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectUsersLoading);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await dispatch(createUser(formData)).unwrap();
      // Успішно створено
      setFormData({ name: '', email: '', role: 'user' });
      alert('Користувача успішно створено!');
    } catch (error) {
      // Обробка помилки
      alert('Помилка створення користувача: ' + error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Ім'я"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        disabled={loading}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        disabled={loading}
        required
      />
      <select
        value={formData.role}
        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
        disabled={loading}
      >
        <option value="user">Користувач</option>
        <option value="admin">Адміністратор</option>
        <option value="moderator">Модератор</option>
      </select>
      <button type="submit" disabled={loading}>
        {loading ? 'Створення...' : 'Створити'}
      </button>
    </form>
  );
};
```

## 3. Оновлення користувача

```typescript
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector, updateUserAsync, selectUsersLoading } from '../redux';
import { User } from '../redux/slices/usersSlice';

interface EditUserProps {
  user: User;
  onCancel: () => void;
}

const EditUserForm: React.FC<EditUserProps> = ({ user, onCancel }) => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectUsersLoading);
  const [editedUser, setEditedUser] = useState(user);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await dispatch(updateUserAsync(editedUser)).unwrap();
      alert('Користувача успішно оновлено!');
      onCancel();
    } catch (error) {
      alert('Помилка оновлення користувача: ' + error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={editedUser.name}
        onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
        disabled={loading}
        required
      />
      <input
        type="email"
        value={editedUser.email}
        onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
        disabled={loading}
        required
      />
      <select
        value={editedUser.role}
        onChange={(e) => setEditedUser({ ...editedUser, role: e.target.value })}
        disabled={loading}
      >
        <option value="user">Користувач</option>
        <option value="admin">Адміністратор</option>
        <option value="moderator">Модератор</option>
      </select>
      <button type="submit" disabled={loading}>
        {loading ? 'Збереження...' : 'Зберегти'}
      </button>
      <button type="button" onClick={onCancel} disabled={loading}>
        Скасувати
      </button>
    </form>
  );
};
```

## 4. Видалення користувача з підтвердженням

```typescript
import React from 'react';
import { useAppDispatch, useAppSelector, deleteUser, selectUsersLoading } from '../redux';
import { User } from '../redux/slices/usersSlice';

interface DeleteUserButtonProps {
  user: User;
}

const DeleteUserButton: React.FC<DeleteUserButtonProps> = ({ user }) => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectUsersLoading);

  const handleDelete = async () => {
    const confirmed = window.confirm(`Ви впевнені, що хочете видалити користувача ${user.name}?`);
    
    if (confirmed) {
      try {
        await dispatch(deleteUser(user.id)).unwrap();
        alert('Користувача успішно видалено!');
      } catch (error) {
        alert('Помилка видалення користувача: ' + error);
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      style={{
        backgroundColor: '#ef4444',
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: loading ? 'not-allowed' : 'pointer',
        opacity: loading ? 0.6 : 1
      }}
    >
      {loading ? 'Видалення...' : 'Видалити'}
    </button>
  );
};
```

## 5. Автоматичне очищення помилок

```typescript
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector, clearError, selectUsersError } from '../redux';

const ErrorHandler: React.FC = () => {
  const dispatch = useAppDispatch();
  const error = useAppSelector(selectUsersError);

  useEffect(() => {
    if (error) {
      // Автоматично очищуємо помилку через 5 секунд
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  if (!error) return null;

  return (
    <div style={{
      backgroundColor: '#ef4444',
      color: 'white',
      padding: '12px',
      borderRadius: '8px',
      margin: '10px 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span>{error}</span>
      <button
        onClick={() => dispatch(clearError())}
        style={{
          backgroundColor: 'transparent',
          border: '1px solid white',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        ✕
      </button>
    </div>
  );
};
```

## 6. Індикатор завантаження з прогрес-баром

```typescript
import React from 'react';
import { useAppSelector, selectUsersLoading } from '../redux';

const LoadingIndicator: React.FC = () => {
  const loading = useAppSelector(selectUsersLoading);

  if (!loading) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      backgroundColor: '#e5e7eb',
      zIndex: 1000
    }}>
      <div style={{
        height: '100%',
        backgroundColor: '#3b82f6',
        animation: 'loading 1s infinite linear',
        transformOrigin: 'left center'
      }} />
      <style>{`
        @keyframes loading {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.5); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
};
```

## 7. Optimistic Updates (Оптимістичні оновлення)

```typescript
// Приклад оптимістичного оновлення - оновлюємо UI одразу, а потім синхронізуємо з сервером
const handleOptimisticUpdate = async (user: User) => {
  // Спочатку оновлюємо локальний стан
  dispatch(updateUser(user));
  
  try {
    // Потім синхронізуємо з сервером
    await dispatch(updateUserAsync(user)).unwrap();
  } catch (error) {
    // Якщо помилка - відкочуємо зміни
    dispatch(fetchUsers()); // Перезавантажуємо з сервера
    alert('Помилка оновлення: ' + error);
  }
};
```

## Корисні поради:

1. **Завжди обробляйте стани pending, fulfilled, rejected**
2. **Використовуйте .unwrap()** для отримання результату або помилки
3. **Очищайте помилки** автоматично або по дії користувача
4. **Відключайте UI елементи** під час завантаження
5. **Показуйте індикатори прогресу** для довгих операцій
6. **Використовуйте оптимістичні оновлення** для кращого UX
