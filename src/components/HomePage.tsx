import React from 'react';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { PageProps } from '../types';

const HomePage: React.FC<Omit<PageProps, 'removeFromCart' | 'updateQuantity' | 'getTotalPrice'>> = ({ 
  cart, 
  favorites, 
  addToCart, 
  toggleFavorite, 
  setCurrentPage 
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      <Header 
        cart={cart} 
        favorites={favorites} 
        setCurrentPage={setCurrentPage} 
      />

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-6">
            Welcome to <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">TechStore</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the latest tech gadgets and accessories with amazing deals and fast shipping
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            TechStore
          </h3>
          <p className="text-gray-400">Your one-stop shop for the latest technology</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;