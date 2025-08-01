import React, { useState } from 'react';
import { useAppSelector, useAppDispatch, createUser, selectUsers, selectTheme, selectUsersLoading, selectUsersError } from '../redux';
import UserCard from './UserCard.tsx';

const UserList: React.FC = () => {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const theme = useAppSelector(selectTheme);
  const loading = useAppSelector(selectUsersLoading);
  const error = useAppSelector(selectUsersError);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'user'
  });

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newUser.name && newUser.email) {
      await dispatch(createUser(newUser));
      setNewUser({ name: '', email: '', role: 'user' });
      setShowAddForm(false);
    }
  };

  const containerStyle: React.CSSProperties = {
    backgroundColor: theme.mode === 'light' ? 'white' : '#374151',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: theme.primaryColor,
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '15px'
  };

  const formStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
    padding: '15px',
    backgroundColor: theme.mode === 'light' ? '#f8fafc' : '#4b5563',
    borderRadius: '8px'
  };

  const inputStyle: React.CSSProperties = {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #d1d5db',
    backgroundColor: theme.mode === 'light' ? 'white' : '#6b7280',
    color: theme.mode === 'light' ? '#374151' : '#f9fafb'
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: theme.primaryColor, marginBottom: '15px' }}>
        Список користувачів ({users.length})
      </h2>
      
      <button 
        onClick={() => setShowAddForm(!showAddForm)} 
        style={{
          ...buttonStyle,
          opacity: loading ? 0.6 : 1,
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
        disabled={loading}
      >
        {showAddForm ? 'Скасувати' : 'Додати користувача'}
      </button>

      {showAddForm && (
        <form onSubmit={handleAddUser} style={formStyle}>
          <input
            type="text"
            placeholder="Ім'я"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            style={inputStyle}
            required
            disabled={loading}
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            style={inputStyle}
            required
            disabled={loading}
          />
          <select
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            style={inputStyle}
            disabled={loading}
          >
            <option value="user">Користувач</option>
            <option value="admin">Адміністратор</option>
            <option value="moderator">Модератор</option>
          </select>
          <button 
            type="submit" 
            style={{
              ...buttonStyle,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
            disabled={loading}
          >
            {loading ? 'Додавання...' : 'Додати'}
          </button>
        </form>
      )}

      {users.length === 0 && !loading ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '20px', 
          color: theme.mode === 'light' ? '#6b7280' : '#9ca3af' 
        }}>
          Список користувачів порожній
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {users.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;
