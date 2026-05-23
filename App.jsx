import React, { useState } from 'react';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');

  const pageStyle = {
    minHeight: '100vh',
    background: theme === 'dark' ? '#222' : '#fff',
    color: theme === 'dark' ? '#fff' : '#000'
  };

  return (
    <div style={pageStyle}>
      <div className="bar">
        Dark
        <input
          type="radio"
          name="theme"
          checked={theme === 'dark'}
          onChange={() => setTheme('dark')}
        />
        Light
        <input
          type="radio"
          name="theme"
          checked={theme === 'light'}
          onChange={() => setTheme('light')}
        />
      </div>
      <p className="text">
        Объект state описывает внутреннее состояние компонента, он похож на props
        за тем исключением, что состояние определяется внутри компонента и доступно
        только из компонента. Если props представляет входные данные, которые
        передаются в компонент извне, то состояние хранит такие объекты, которые
        создаются в компоненте и полностью зависят от компонента.
      </p>
    </div>
  );
}

export default App;
