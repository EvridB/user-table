import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ user, onClose }) => {
  if (!user) return null;

  // Используем Portal для рендеринга вне иерархии таблицы
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <div className="modal-header">
          <img src={user.image} alt="Avatar" className="user-avatar" />
          <h2>{`${user.lastName} ${user.firstName} ${user.maidenName || ''}`}</h2>
        </div>

        <div className="modal-body">
          <p><strong>Возраст:</strong> {user.age}</p>
          <p><strong>Телефон:</strong> {user.phone}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <hr />
          <p><strong>Адрес:</strong> {`${user.address.city}, ${user.address.address}`}</p>
          <p><strong>Рост:</strong> {user.height} см</p>
          <p><strong>Вес:</strong> {user.weight} кг</p>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
