import React from 'react';

const Pagination = ({ currentPage, totalItems, limit, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / limit);

  // Если данных нет или страница всего одна — скрываем пагинацию
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button 
        disabled={currentPage === 1} 
        onClick={() => onPageChange(currentPage - 1)}
        className="page-btn"
      >
        &laquo; Назад
      </button>

      <div className="page-info">
        Страница <strong>{currentPage}</strong> из {totalPages}
      </div>

      <button 
        disabled={currentPage === totalPages} 
        onClick={() => onPageChange(currentPage + 1)}
        className="page-btn"
      >
        Вперед &raquo;
      </button>
    </div>
  );
};

export default Pagination;
