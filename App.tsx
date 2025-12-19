
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { PRODUCTS } from './constants';
import { Product, CartItem, Order } from './types';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import AIAssistant from './components/AIAssistant';
import CheckoutModal from './components/CheckoutModal';
import ProductDetail from './components/ProductDetail';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('bakery_orders');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    localStorage.setItem('bakery_orders', JSON.stringify(orders));
  }, [orders]);

  const handleAddToCart = useCallback((product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  }, []);

  const handleRemoveFromCart = useCallback((id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const handleUpdateQuantity = useCallback((id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const handleCreateOrder = useCallback((orderDetails: any) => {
    const newOrder: Order = {
      ...orderDetails,
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: [...cartItems],
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    setOrders(prev => [...prev, newOrder]);
    setCartItems([]);
    setIsCheckoutOpen(false);
  }, [cartItems]);

  const handleUpdateOrderStatus = useCallback((id: string, status: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, status } : order
    ));
  }, []);

  const handleDeleteOrder = useCallback((id: string) => {
    if (window.confirm('Удалить этот заказ?')) {
      setOrders(prev => prev.filter(order => order.id !== id));
    }
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const categories = [
    { id: 'all', name: 'Все', icon: '✨' },
    { id: 'savory', name: 'Крендели', icon: '🥨' },
    { id: 'sweet', name: 'Сладкое', icon: '🥐' },
    { id: 'bread', name: 'Хлеб', icon: '🍞' },
    { id: 'drink', name: 'Напитки', icon: '☕' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[70vh] flex items-center justify-center text-center px-4 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600" 
              alt="Bakery Interior" 
              className="w-full h-full object-cover brightness-[0.4]"
              crossOrigin="anonymous"
              // @ts-ignore
              fetchpriority="high"
            />
          </div>
          <div className="relative z-10 max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <span className="inline-block px-4 py-2 bg-orange-600/20 backdrop-blur-md border border-orange-400/30 text-orange-200 rounded-full text-sm font-bold tracking-widest mb-6">
              ЛУЧШАЯ ПЕКАРНЯ В ГОРОДЕ
            </span>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 drop-shadow-2xl">
              Искусство <br /><span className="text-orange-400 font-serif italic">свежей</span> выпечки
            </h1>
            <p className="text-xl md:text-2xl text-orange-50 mb-10 max-w-2xl mx-auto drop-shadow-md font-light">
              Мы верим, что счастье пахнет горячим хлебом. Начните свой день с теплого гостеприимства и хрустящей корочки.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#menu" 
                className="bg-orange-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-orange-700 transition shadow-2xl hover:shadow-orange-900/40 flex items-center justify-center space-x-2"
              >
                <span>Перейти к Меню</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-white relative z-20 -mt-10 rounded-t-[3rem] shadow-inner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="p-8 rounded-3xl hover:bg-orange-50 transition-colors duration-500">
                <div className="text-6xl mb-6">🌾</div>
                <h3 className="text-2xl font-bold font-serif mb-4">Живая закваска</h3>
                <p className="text-gray-500 leading-relaxed">Мы не используем промышленные дрожжи. Наша закваска живет уже 5 лет и дарит хлебу неповторимый вкус.</p>
              </div>
              <div className="p-8 rounded-3xl hover:bg-orange-50 transition-colors duration-500">
                <div className="text-6xl mb-6">🔥</div>
                <h3 className="text-2xl font-bold font-serif mb-4">Каменная печь</h3>
                <p className="text-gray-500 leading-relaxed">Традиционная выпечка на поду позволяет добиться той самой идеальной хрустящей корочки и пористого мякиша.</p>
              </div>
              <div className="p-8 rounded-3xl hover:bg-orange-50 transition-colors duration-500">
                <div className="text-6xl mb-6">🥐</div>
                <h3 className="text-2xl font-bold font-serif mb-4">Ручная работа</h3>
                <p className="text-gray-500 leading-relaxed">Никаких машин. Каждый крендель закручен руками мастера с любовью и вниманием к деталям.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="py-24 bg-orange-50/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-orange-900 font-serif mb-4">Наше Меню</h2>
              <p className="text-gray-600 max-w-xl mx-auto text-lg italic">От классических немецких кренделей до изысканных десертов.</p>
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                    activeCategory === cat.id 
                      ? 'bg-orange-600 text-white shadow-xl shadow-orange-200 scale-105' 
                      : 'bg-white text-gray-600 hover:bg-orange-100 border border-orange-100'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-orange-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <span className="text-4xl">🥨</span>
              <span className="text-3xl font-bold font-serif">Кренделек</span>
            </div>
            <p className="text-orange-100/60 leading-relaxed">
              Ваша любимая пекарня на углу. Свежесть, качество и любовь в каждом кусочке.
            </p>
            <button 
              onClick={() => setIsAdminOpen(true)}
              className="text-xs text-orange-100/20 hover:text-orange-400 transition uppercase tracking-widest"
            >
              Панель администратора
            </button>
          </div>
          <div>
            <h4 className="font-bold text-xl mb-8 font-serif">Навигация</h4>
            <ul className="space-y-4 text-orange-100/80">
              <li><a href="#" className="hover:text-orange-400 transition">Главная</a></li>
              <li><a href="#menu" className="hover:text-orange-400 transition">Меню</a></li>
              <li><a href="#about" className="hover:text-orange-400 transition">О нас</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xl mb-8 font-serif">Время работы</h4>
            <ul className="space-y-4 text-orange-100/80">
              <li className="flex justify-between">
                <span>Пн - Пт:</span>
                <span className="font-bold">07:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Сб - Вс:</span>
                <span className="font-bold">08:00 - 21:00</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xl mb-8 font-serif">Контакты</h4>
            <ul className="space-y-4 text-orange-100/80">
              <li className="flex items-center space-x-3">
                <span>📍</span>
                <span>ул. Пшеничная, 12, Москва</span>
              </li>
              <li className="flex items-center space-x-3">
                <span>📞</span>
                <span>+7 (999) 000-00-00</span>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <Cart 
        items={cartItems} 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderSuccess={handleCreateOrder}
      />

      <ProductDetail 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <AIAssistant />

      {isAdminOpen && (
        <AdminPanel 
          orders={orders}
          onUpdateStatus={handleUpdateOrderStatus}
          onDeleteOrder={handleDeleteOrder}
          onClose={() => setIsAdminOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
