import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch, logout, selectTheme, selectCurrentUser, fetchUsers, selectUsersLoading, selectUsersError, clearError } from '../redux';
import UserList from './UserList.tsx';
import ThemeControls from './ThemeControls.tsx';

const UserDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);
  const currentUser = useAppSelector(selectCurrentUser);
  const loading = useAppSelector(selectUsersLoading);
  const error = useAppSelector(selectUsersError);

  // Завантаження користувачів при монтуванні компонента
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Очищення помилок через 5 секунд
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleRefreshUsers = () => {
    dispatch(fetchUsers());
  };

  const containerStyle: React.CSSProperties = {
    padding: '20px',
    backgroundColor: theme.mode === 'light' ? '#f8fafc' : '#1f2937',
    color: theme.mode === 'light' ? '#374151' : '#f9fafb',
    minHeight: '100vh',
    transition: 'all 0.3s ease'
  };

  const headerStyle: React.CSSProperties = {
    color: theme.primaryColor,
    marginBottom: '20px'
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Панель користувача</h1>
      
      {/* Індикатор загрузки */}
      {loading && (
        <div style={{ 
          backgroundColor: theme.primaryColor, 
          color: 'white', 
          padding: '10px', 
          borderRadius: '4px', 
          marginBottom: '10px',
          textAlign: 'center'
        }}>
          Завантаження...
        </div>
      )}

      {/* Відображення помилок */}
      {error && (
        <div style={{ 
          backgroundColor: '#ef4444', 
          color: 'white', 
          padding: '10px', 
          borderRadius: '4px', 
          marginBottom: '10px',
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
              borderRadius: '2px',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>
      )}
      
      {currentUser ? (
        <div style={{ marginBottom: '20px', padding: '10px', border: `2px solid ${theme.primaryColor}`, borderRadius: '8px' }}>
          <h3>Поточний користувач:</h3>
          <p><strong>Ім'я:</strong> {currentUser.name}</p>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>Роль:</strong> {currentUser.role}</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button 
              onClick={handleLogout}
              style={{
                backgroundColor: theme.secondaryColor,
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Вийти
            </button>
            <button 
              onClick={handleRefreshUsers}
              disabled={loading}
              style={{
                backgroundColor: loading ? '#9ca3af' : theme.primaryColor,
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Завантаження...' : 'Оновити користувачів'}
            </button>
          </div>
        </div>
      ) : (
        <p>Користувач не авторизований</p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <UserList />
        <ThemeControls />
      </div>
    </div>
  );
};

export default UserDashboard;
