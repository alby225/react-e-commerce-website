import React from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';

// Types
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface HomePageProps {
  cart: CartItem[];
  favorites: number[];
  addToCart: (product: Product) => void;
  toggleFavorite: (productId: number) => void;
  setCurrentPage: (page: 'home' | 'cart') => void;
}

const HomePage: React.FC<HomePageProps> = ({ 
  cart, 
  favorites, 
  addToCart, 
  toggleFavorite, 
  setCurrentPage 
}) => {
  // Sample products data
  const products: Product[] = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 89.99,
      image: "public\\wireless_headphone.png",
      rating: 4.5,
      description: "Premium wireless headphones with noise cancellation"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 199.99,
      image: "public\\smart-watch.jpg",
      rating: 4.8,
      description: "Advanced fitness tracking and health monitoring"
    },
    {
      id: 3,
      name: "Laptop Backpack",
      price: 49.99,
      image: "public\\laptop backpack.webp",
      rating: 4.3,
      description: "Durable and stylish laptop backpack for professionals"
    },
    {
      id: 4,
      name: "Smartphone",
      price: 599.99,
      image: "public\\smartphone.jpeg",
      rating: 4.7,
      description: "Latest smartphone with advanced camera technology"
    },
    {
      id: 5,
      name: "Gaming Mouse",
      price: 79.99,
      image: "public\\gaming mouse.jpeg",
      rating: 4.6,
      description: "High-precision gaming mouse with RGB lighting"
    },
    {
      id: 6,
      name: "Bluetooth Speaker",
      price: 39.99,
      image: "public\\bluetooth-speake.png",
      rating: 4.4,
      description: "Portable bluetooth speaker with rich bass"
    }
  ];

  const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group">
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <button
          onClick={() => toggleFavorite(product.id)}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
            favorites.includes(product.id) 
              ? 'bg-red-500 text-white' 
              : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
          }`}
        >
          <Heart size={18} />
        </button>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-3 text-sm">{product.description}</p>
        <div className="flex items-center mb-3">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={16} 
              className={`${
                i < Math.floor(product.rating) 
                  ? 'text-yellow-400 fill-current' 
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="ml-2 text-sm text-gray-600">({product.rating})</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            ${product.price}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              TechStore
            </h1>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-purple-600 transition-colors">
                <Heart size={24} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setCurrentPage('cart')}
                className="relative p-2 text-gray-600 hover:text-purple-600 transition-colors"
              >
                <ShoppingCart size={24} />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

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
            <ProductCard key={product.id} product={product} />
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