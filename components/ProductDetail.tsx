
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-white/20 backdrop-blur-xl text-white md:text-gray-400 md:bg-gray-100 hover:bg-white md:hover:bg-gray-200 rounded-full transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
          <div className="mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
              {product.category === 'sweet' ? 'Сладкое' : product.category === 'savory' ? 'Сытное' : product.category === 'bread' ? 'Хлеб' : 'Напитки'}
            </span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-serif">{product.name}</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description}
            <br /><br />
            Наши пекари используют только традиционные методы закваски, что придает этому изделию неповторимый вкус и аромат. Каждое утро мы вручную замешиваем тесто, чтобы вы могли насладиться свежестью.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-24 font-semibold text-gray-700">Состав:</span>
              <span>Мука в/с, артезианская вода, морская соль, закваска, фермерское сливочное масло.</span>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <span className="w-24 font-semibold text-gray-700">Вес:</span>
              <span>~120 грамм</span>
            </div>
          </div>

          <div className="mt-auto">
            <div className="flex items-center justify-between mb-6">
              <span className="text-3xl font-bold text-orange-800">{product.price} ₽</span>
              <div className="flex items-center space-x-4 bg-gray-50 p-1 rounded-2xl border border-gray-100">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl hover:bg-white transition"
                >-</button>
                <span className="font-bold text-lg w-6 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl hover:bg-white transition"
                >+</button>
              </div>
            </div>
            
            <button 
              onClick={handleAddToCart}
              className="w-full bg-orange-600 text-white font-bold py-5 rounded-[1.5rem] hover:bg-orange-700 transition shadow-xl shadow-orange-200 flex items-center justify-center space-x-3 text-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span>Добавить {(product.price * quantity).toLocaleString()} ₽</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
