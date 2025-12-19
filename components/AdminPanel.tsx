
import React from 'react';
import { Order } from '../types';

interface AdminPanelProps {
  orders: Order[];
  onUpdateStatus: (id: string, status: Order['status']) => void;
  onDeleteOrder: (id: string) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ orders, onUpdateStatus, onDeleteOrder, onClose }) => {
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-yellow-100 text-yellow-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusName = (status: Order['status']) => {
    switch (status) {
      case 'new': return 'Новый';
      case 'preparing': return 'Готовится';
      case 'ready': return 'Готов';
      case 'completed': return 'Завершен';
      default: return status;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gray-100 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif">Панель управления заказами</h1>
            <p className="text-gray-500">Всего заказов: {orders.length}</p>
          </div>
          <button 
            onClick={onClose}
            className="bg-white px-6 py-2 rounded-xl shadow-sm border border-gray-200 font-bold hover:bg-gray-50 transition"
          >
            Закрыть CMS
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center shadow-sm">
            <span className="text-6xl mb-4 block">📋</span>
            <h2 className="text-2xl font-bold text-gray-400">Заказов пока нет</h2>
          </div>
        ) : (
          <div className="grid gap-6">
            {[...orders].reverse().map(order => (
              <div key={order.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-mono text-gray-400">#{order.id}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                      {getStatusName(order.status)}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(order.createdAt).toLocaleString('ru-RU')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{order.name}</h3>
                  <p className="text-orange-600 font-bold mb-4">{order.phone}</p>
                  
                  <div className="space-y-2">
                    {order.items.map(item => (
                      <div key={item.id} className="text-sm text-gray-600 flex justify-between border-b border-gray-50 pb-1">
                        <span>{item.name} x{item.quantity}</span>
                        <span className="font-medium">{item.price * item.quantity} ₽</span>
                      </div>
                    ))}
                    <div className="pt-2 flex justify-between font-bold text-gray-900">
                      <span>Итого:</span>
                      <span>{order.total} ₽</span>
                    </div>
                  </div>
                </div>

                <div className="md:w-64 space-y-3">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Управление</div>
                  <select 
                    value={order.status}
                    onChange={(e) => onUpdateStatus(order.id, e.target.value as Order['status'])}
                    className="w-full p-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                  >
                    <option value="new">Новый</option>
                    <option value="preparing">Готовится</option>
                    <option value="ready">Готов</option>
                    <option value="completed">Завершен</option>
                  </select>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => onDeleteOrder(order.id)}
                      className="bg-red-50 text-red-600 p-2 rounded-lg hover:bg-red-100 transition text-xs font-bold"
                    >
                      Удалить
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(order.id, 'completed')}
                      className="bg-green-50 text-green-600 p-2 rounded-lg hover:bg-green-100 transition text-xs font-bold"
                    >
                      Выполнен
                    </button>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-xl text-xs text-gray-500">
                    <p><strong>Тип:</strong> {order.type === 'delivery' ? '🚗 Доставка' : '🛍️ Самовывоз'}</p>
                    <p><strong>Оплата:</strong> {order.payment === 'card' ? '💳 Карта' : '💵 Наличные'}</p>
                    {order.address && <p className="mt-1"><strong>Адрес:</strong> {order.address}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
