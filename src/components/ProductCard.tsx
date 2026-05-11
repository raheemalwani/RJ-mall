import { useState } from 'react';
import { Product } from '../types';
import { Plus, Minus, ShoppingCart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(q => q + 1);
  const decrement = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  return (
    <motion.div
      layout
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all h-full flex flex-col group"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=400&fit=crop';
          }}
        />
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {product.isNewArrival && (
            <div className="bg-amber-400 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center shadow-lg">
              <Sparkles className="w-3 h-3 mr-1" />
              New Arrival
            </div>
          )}
        </div>
        <div className="absolute top-4 right-4 bg-royal-blue text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
          ${product.price}
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <h4 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h4>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button 
                onClick={decrement}
                className="p-1 hover:text-royal-blue transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-bold text-sm">{quantity}</span>
              <button 
                onClick={increment}
                className="p-1 hover:text-royal-blue transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="font-bold text-gray-900">
              ${(product.price * quantity).toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product, quantity)}
            className="w-full bg-royal-blue text-white py-3 rounded-xl font-bold flex items-center justify-center hover:bg-royal-blue-light transition-all active:scale-95 group"
          >
            <ShoppingCart className="w-4 h-4 mr-2 group-hover:scale-110" />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}

