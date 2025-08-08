import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { CartItemProps } from '../types';

const CartItem: React.FC<CartItemProps> = ({ 
  item, 
  updateQuantity, 
  removeFromCart 
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center space-x-6">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-24 h-24 object-cover rounded-xl"
        />
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
          <p className="text-gray-600">{item.description}</p>
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2">
            ${item.price}
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="text-xl font-bold w-8 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full transition-colors"
          >
            <Plus size={16} />
          </button>
          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;