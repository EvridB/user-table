import React, { useState, useEffect, useCallback } from 'react';
import Table from './components/Table';
import Filters from './components/Filters';
import Pagination from './components/Pagination';
import Modal from './components/Modal';

const App = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [sort, setSort] = useState({ key: '', order: 'none' }); 
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const limit = 10;

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const skip = (page - 1) * limit;
      
      // 1. ПУТЬ: Документация говорит: поиск идет через /users/search
      let baseUrl = searchQuery 
        ? 'https://dummyjson.com' 
        : 'https://dummyjson.com';

      const url = new URL(baseUrl);

      // 2. ПАРАМЕТРЫ: q для поиска, limit и skip для пагинации
      if (searchQuery) url.searchParams.append('q', searchQuery);
      url.searchParams.append('limit', limit.toString());
      url.searchParams.append('skip', skip.toString());

      // 3. СОРТИРОВКА: Документация требует sortBy и order
      if (sort.key && sort.order !== 'none') {
        url.searchParams.append('sortBy', sort.key);
        url.searchParams.append('order', sort.order);
      }

      console.log("Запрос по документации:", url.toString());

      const response = await fetch(url.toString());
      
      if (!response.ok) {
        throw new Error(`Ошибка API: ${response.status}`);
      }
      
      const data = await response.json();
      
      // API возвращает объект { users: [...], total: 100, ... }
      setUsers(data.users || []);
      setTotal(data.total || 0);

    } catch (err) {
      console.error("Ошибка при работе с ресурсом:", err);
      setError("Ошибка загрузки. Проверьте консоль или URL.");
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, sort, limit]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div className="app-container">
      <h1>Управление пользователями</h1>
      
      <Filters onSearch={(q) => { setSearchQuery(q); setPage(1); }} />

      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

      <div className="table-section">
        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <Table 
            users={users} 
            sort={sort} 
            onSort={setSort} 
            onRowClick={setSelectedUser}
          />
        )}
      </div>

      <Pagination 
        currentPage={page} 
        totalItems={total} 
        limit={limit} 
        onPageChange={setPage} 
      />

      {selectedUser && (
        <Modal 
          user={selectedUser} 
          onClose={() => setSelectedUser(null)} 
        />
      )}
    </div>
  );
};

export default App;
