import React, { useState } from 'react';
import { useAppSelector, useAppDispatch, deleteUser, updateUserAsync, setCurrentUser, selectTheme, selectCurrentUser, selectUsersLoading } from '../redux';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface UserCardProps {
  user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);
  const currentUser = useAppSelector(selectCurrentUser);
  const loading = useAppSelector(selectUsersLoading);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const isCurrentUser = currentUser?.id === user.id;

  const handleRemoveUser = async () => {
    if (window.confirm(`Ви впевнені, що хочете видалити користувача ${user.name}?`)) {
      await dispatch(deleteUser(user.id));
    }
  };

  const handleSelectUser = () => {
    dispatch(setCurrentUser(isCurrentUser ? null : user));
  };

  const handleUpdateUser = async () => {
    await dispatch(updateUserAsync(editedUser));
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  const cardStyle: React.CSSProperties = {
    padding: '15px',
    border: isCurrentUser ? `2px solid ${theme.primaryColor}` : `1px solid ${theme.secondaryColor}`,
    borderRadius: '8px',
    backgroundColor: theme.mode === 'light' ? '#f9fafb' : '#4b5563',
    color: theme.mode === 'light' ? '#374151' : '#f9fafb',
    position: 'relative'
  };

  const roleStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold',
    backgroundColor: 
      user.role === 'admin' ? '#ef4444' :
      user.role === 'moderator' ? '#f59e0b' :
      '#10b981',
    color: 'white'
  };

  const buttonStyle: React.CSSProperties = {
    padding: '6px 12px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '12px',
    marginRight: '5px'
  };

  const selectButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: isCurrentUser ? theme.secondaryColor : theme.primaryColor,
    color: 'white'
  };

  const deleteButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: '#ef4444',
    color: 'white'
  };

  const inputStyle: React.CSSProperties = {
    padding: '4px 8px',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    backgroundColor: theme.mode === 'light' ? 'white' : '#6b7280',
    color: theme.mode === 'light' ? '#374151' : '#f9fafb',
    fontSize: '12px',
    width: '100%',
    marginBottom: '8px'
  };

  return (
    <div style={cardStyle}>
      {isCurrentUser && (
        <div style={{
          position: 'absolute',
          top: '5px',
          right: '5px',
          backgroundColor: theme.primaryColor,
          color: 'white',
          padding: '2px 6px',
          borderRadius: '4px',
          fontSize: '10px'
        }}>
          Активний
        </div>
      )}
      
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editedUser.name}
            onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
            style={inputStyle}
            placeholder="Ім'я"
            disabled={loading}
          />
          <input
            type="email"
            value={editedUser.email}
            onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
            style={inputStyle}
            placeholder="Email"
            disabled={loading}
          />
          <select
            value={editedUser.role}
            onChange={(e) => setEditedUser({ ...editedUser, role: e.target.value })}
            style={inputStyle}
            disabled={loading}
          >
            <option value="user">Користувач</option>
            <option value="admin">Адміністратор</option>
            <option value="moderator">Модератор</option>
          </select>
          <div style={{ marginTop: '8px' }}>
            <button
              onClick={handleUpdateUser}
              style={{
                ...buttonStyle,
                backgroundColor: theme.primaryColor,
                color: 'white',
                marginRight: '5px',
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              disabled={loading}
            >
              {loading ? 'Збереження...' : 'Зберегти'}
            </button>
            <button
              onClick={handleCancelEdit}
              style={{
                ...buttonStyle,
                backgroundColor: theme.secondaryColor,
                color: 'white'
              }}
              disabled={loading}
            >
              Скасувати
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h4 style={{ margin: '0 0 8px 0', color: theme.primaryColor }}>
            {user.name}
          </h4>
          
          <p style={{ margin: '4px 0', fontSize: '14px' }}>
            <strong>Email:</strong> {user.email}
          </p>
          
          <p style={{ margin: '8px 0' }}>
            <span style={roleStyle}>
              {user.role === 'admin' ? 'Адміністратор' :
               user.role === 'moderator' ? 'Модератор' :
               'Користувач'}
            </span>
          </p>

          <div style={{ marginTop: '12px' }}>
            <button
              onClick={handleSelectUser}
              style={{
                ...selectButtonStyle,
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              disabled={loading}
            >
              {isCurrentUser ? 'Деактивувати' : 'Вибрати'}
            </button>
            
            <button
              onClick={() => setIsEditing(true)}
              style={{
                ...buttonStyle,
                backgroundColor: '#f59e0b',
                color: 'white',
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              disabled={loading}
            >
              Редагувати
            </button>

            <button
              onClick={handleRemoveUser}
              style={{
                ...deleteButtonStyle,
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              disabled={loading}
            >
              {loading ? 'Видалення...' : 'Видалити'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserCard;
