
import React, { useState } from 'react';
import { OrderDetails, CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: (details: OrderDetails) => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, cartItems, onOrderSuccess }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<OrderDetails>({
    name: '',
    phone: '',
    type: 'pickup',
    address: '',
    payment: 'card',
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Имитация отправки на сервер
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    onOrderSuccess(formData);
    setStep(3); // Успех
  };

  const handleFinish = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-orange-950/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {step < 3 && (
          <div className="bg-orange-600 p-6 text-white text-center">
            <h2 className="text-2xl font-bold font-serif">Оформление заказа</h2>
            <div className="flex justify-center mt-4 space-x-2">
              <div className={`h-2 w-12 rounded-full ${step >= 1 ? 'bg-white' : 'bg-white/30'}`} />
              <div className={`h-2 w-12 rounded-full ${step >= 2 ? 'bg-white' : 'bg-white/30'}`} />
            </div>
          </div>
        )}

        <div className="p-8">
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Контактные данные</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ваше имя</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none transition"
                  placeholder="Иван Иванов"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none transition"
                  placeholder="+7 (999) 000-00-00"
                />
              </div>
              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 transition shadow-lg shadow-orange-200"
                >
                  Далее
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Доставка и оплата</h3>
              
              <div className="flex p-1 bg-gray-100 rounded-xl mb-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'pickup' })}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${formData.type === 'pickup' ? 'bg-white shadow text-orange-600' : 'text-gray-500'}`}
                >
                  Самовывоз
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'delivery' })}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${formData.type === 'delivery' ? 'bg-white shadow text-orange-600' : 'text-gray-500'}`}
                >
                  Доставка
                </button>
              </div>

              {formData.type === 'delivery' && (
                <div className="animate-in slide-in-from-top-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Адрес доставки</label>
                  <textarea
                    required
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none transition"
                    placeholder="Улица, дом, квартира..."
                    rows={2}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Способ оплаты</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`cursor-pointer border-2 rounded-xl p-3 flex flex-col items-center transition ${formData.payment === 'card' ? 'border-orange-500 bg-orange-50' : 'border-gray-100 hover:border-orange-200'}`}>
                    <input type="radio" className="hidden" name="payment" checked={formData.payment === 'card'} onChange={() => setFormData({...formData, payment: 'card'})} />
                    <span className="text-2xl mb-1">💳</span>
                    <span className="text-xs font-bold text-gray-700">Картой</span>
                  </label>
                  <label className={`cursor-pointer border-2 rounded-xl p-3 flex flex-col items-center transition ${formData.payment === 'cash' ? 'border-orange-500 bg-orange-50' : 'border-gray-100 hover:border-orange-200'}`}>
                    <input type="radio" className="hidden" name="payment" checked={formData.payment === 'cash'} onChange={() => setFormData({...formData, payment: 'cash'})} />
                    <span className="text-2xl mb-1">💵</span>
                    <span className="text-xs font-bold text-gray-700">Наличными</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t mt-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-500">К оплате:</span>
                  <span className="text-2xl font-bold text-orange-800">{total} ₽</span>
                </div>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition"
                  >
                    Назад
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-700 transition shadow-lg shadow-orange-200 disabled:opacity-70 flex items-center justify-center space-x-2"
                  >
                    {loading ? <span>Загружаем...</span> : <span>Оплатить {total} ₽</span>}
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-8 space-y-6 animate-in zoom-in-95">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-5xl">✓</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2 font-serif">Заказ принят!</h2>
              <p className="text-gray-500">Мы уже начали разогревать печь! Номер заказа сохранился в нашей системе.</p>
              <button
                onClick={handleFinish}
                className="w-full bg-orange-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-700 transition shadow-lg"
              >
                Вернуться на главную
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
