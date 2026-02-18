import React, { useState, useEffect } from 'react';

const Filters = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState('');

  // Используем useEffect для реализации Debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      onSearch(inputValue);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [inputValue, onSearch]);

  return (
    <div className="filters-container">
      <input
        type="text"
        placeholder="Поиск по ФИО, телефону или почте..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="search-input"
      />
      {inputValue && (
        <button 
          className="clear-btn" 
          onClick={() => setInputValue('')}
        >
          Очистить
        </button>
      )}
    </div>
  );
};

export default Filters;
