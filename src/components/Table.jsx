import React, { useState } from 'react';

const Table = ({ users, sort, onSort, onRowClick }) => {
  // Состояние для ширины колонок (в пикселях)
  const [columnWidths, setColumnWidths] = useState({
    lastName: 150,
    firstName: 120,
    maidenName: 120,
    age: 80,
    gender: 80,
    phone: 150,
    email: 200,
    address: 250,
  });

  // Функция для циклического переключения сортировки: none -> asc -> desc -> none
  const handleSortClick = (key) => {
    let nextOrder = 'asc';
    if (sort.key === key) {
      if (sort.order === 'asc') nextOrder = 'desc';
      else if (sort.order === 'desc') nextOrder = 'none';
    }
    onSort({ key: nextOrder === 'none' ? '' : key, order: nextOrder });
  };

  // Логика изменения ширины колонки
  const startResizing = (key, e) => {
    e.stopPropagation(); // Чтобы не срабатывала сортировка при клике на ресайзер
    const startX = e.pageX;
    const startWidth = columnWidths[key];

    const onMouseMove = (moveEvent) => {
      const currentWidth = startWidth + (moveEvent.pageX - startX);
      if (currentWidth >= 50) {
        setColumnWidths((prev) => ({ ...prev, [key]: currentWidth }));
      }
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  // Вспомогательная функция для иконок сортировки
  const getSortIcon = (key) => {
    if (sort.key !== key) return '↕️';
    if (sort.order === 'asc') return '🔼';
    if (sort.order === 'desc') return '🔽';
    return '↕️';
  };

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {[
              { label: 'Фамилия', key: 'lastName', sortable: true },
              { label: 'Имя', key: 'firstName', sortable: true },
              { label: 'Отчество', key: 'maidenName', sortable: true },
              { label: 'Возраст', key: 'age', sortable: true },
              { label: 'Пол', key: 'gender', sortable: true },
              { label: 'Телефон', key: 'phone', sortable: true },
              { label: 'Email', key: 'email', sortable: false },
              { label: 'Адрес', key: 'address', sortable: false },
            ].map((col) => (
              <th 
                key={col.key} 
                style={{ width: columnWidths[col.key] }}
                onClick={() => col.sortable && handleSortClick(col.key)}
              >
                <div className="th-content">
                  {col.label} {col.sortable && <span className="sort-icon">{getSortIcon(col.key)}</span>}
                </div>
                {/* Ресайзер — полоска справа */}
                <div 
                  className="resizer" 
                  onMouseDown={(e) => startResizing(col.key, e)}
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} onClick={() => onRowClick(user)} style={{ cursor: 'pointer' }}>
              <td>{user.lastName}</td>
              <td>{user.firstName}</td>
              <td>{user.maidenName}</td>
              <td>{user.age}</td>
              <td>{user.gender}</td>
              <td>{user.phone}</td>
              <td>{user.email}</td>
              <td>{`${user.address.country}, ${user.address.city}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {users.length === 0 && <p style={{ textAlign: 'center', padding: '20px' }}>Пользователи не найдены</p>}
    </div>
  );
};

export default Table;
