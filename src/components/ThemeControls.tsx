import React, { useState } from 'react';
import { useAppSelector, useAppDispatch, toggleTheme, updateThemeColors, selectTheme } from '../redux';

const ThemeControls: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);
  const [primaryColor, setPrimaryColor] = useState(theme.primaryColor);
  const [secondaryColor, setSecondaryColor] = useState(theme.secondaryColor);

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  const handleColorUpdate = () => {
    dispatch(updateThemeColors({ 
      primary: primaryColor, 
      secondary: secondaryColor 
    }));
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
    marginBottom: '15px',
    width: '100%'
  };

  const inputStyle: React.CSSProperties = {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #d1d5db',
    backgroundColor: theme.mode === 'light' ? 'white' : '#6b7280',
    color: theme.mode === 'light' ? '#374151' : '#f9fafb',
    width: '100%',
    marginBottom: '10px'
  };

  const colorInputStyle: React.CSSProperties = {
    width: '100%',
    height: '40px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '10px'
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    color: theme.mode === 'light' ? '#374151' : '#f9fafb'
  };

  const previewStyle: React.CSSProperties = {
    padding: '15px',
    borderRadius: '8px',
    marginTop: '15px',
    backgroundColor: theme.mode === 'light' ? '#f8fafc' : '#4b5563',
    border: `2px solid ${theme.primaryColor}`
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: theme.primaryColor, marginBottom: '15px' }}>
        Налаштування теми
      </h2>

      <button onClick={handleToggleTheme} style={buttonStyle}>
        Перемкнути на {theme.mode === 'light' ? 'темну' : 'світлу'} тему
      </button>

      <div style={{ marginBottom: '20px' }}>
        <label style={labelStyle}>Основний колір:</label>
        <input
          type="color"
          value={primaryColor}
          onChange={(e) => setPrimaryColor(e.target.value)}
          style={colorInputStyle}
        />
        
        <label style={labelStyle}>Другорядний колір:</label>
        <input
          type="color"
          value={secondaryColor}
          onChange={(e) => setSecondaryColor(e.target.value)}
          style={colorInputStyle}
        />

        <button onClick={handleColorUpdate} style={{
          ...buttonStyle,
          backgroundColor: theme.secondaryColor
        }}>
          Застосувати кольори
        </button>
      </div>

      <div style={previewStyle}>
        <h4 style={{ color: theme.primaryColor, margin: '0 0 10px 0' }}>
          Попередній перегляд теми
        </h4>
        <p style={{ margin: '5px 0', color: theme.mode === 'light' ? '#374151' : '#f9fafb' }}>
          <strong>Режим:</strong> {theme.mode === 'light' ? 'Світла тема' : 'Темна тема'}
        </p>
        <p style={{ margin: '5px 0', color: theme.primaryColor }}>
          <strong>Основний колір:</strong> {theme.primaryColor}
        </p>
        <p style={{ margin: '5px 0', color: theme.secondaryColor }}>
          <strong>Другорядний колір:</strong> {theme.secondaryColor}
        </p>
      </div>
    </div>
  );
};

export default ThemeControls;
