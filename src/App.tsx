import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryCard from './components/CategoryCard';
import ProductCard from './components/ProductCard';
import SectionHeading from './components/SectionHeading';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderSuccess from './components/OrderSuccess';
import Offers from './components/Offers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { categories, products } from './data';
import { Product, CartItem } from './types';
import { X, Search, Filter } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showOnlyNewArrivals, setShowOnlyNewArrivals] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    let result = products;
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (showOnlyNewArrivals) {
      result = result.filter(p => p.isNewArrival);
    }
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return result;
  }, [selectedCategory, searchQuery, showOnlyNewArrivals]);

  const handleAddToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    // Optional: Open cart if you want immediate feedback
    // setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    }));
  };

  const handlePlaceOrder = () => {
    setIsCheckoutOpen(false);
    setIsOrderSuccessOpen(true);
    setCart([]); // Clear cart
  };

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans">
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        {/* Hero Section */}
        <Hero 
          onShopNow={() => handleNavigate('categories')} 
          onViewOffers={() => handleNavigate('offers')}
        />

        {/* Categories Showcase */}
        <section id="categories" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading 
              title="Browse Categories" 
              subtitle="Find everything you need across our diverse selection of premium product categories."
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <CategoryCard 
                  key={category.id} 
                  category={category} 
                  onClick={(id) => {
                    setSelectedCategory(id);
                    handleNavigate('products');
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-24 bg-white min-h-[600px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-6 md:space-y-0">
              <SectionHeading 
                title={
                  showOnlyNewArrivals 
                    ? 'New Arrivals' 
                    : selectedCategory 
                      ? categories.find(c => c.id === selectedCategory)?.name || 'Products' 
                      : 'All Products'
                }
                subtitle={
                  showOnlyNewArrivals
                    ? 'Check out the latest and trendiest items just added to RJ Mall.'
                    : selectedCategory 
                      ? `Explore our featured ${selectedCategory} collection.` 
                      : 'Discover our full range of curated shopping items.'
                }
                className="mb-0"
              />

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-royal-blue focus:border-royal-blue outline-none transition-all w-full sm:w-64"
                  />
                </div>
                {(selectedCategory || showOnlyNewArrivals || searchQuery) && (
                  <button 
                    onClick={() => {
                      setSelectedCategory(null);
                      setShowOnlyNewArrivals(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center justify-center px-4 py-2 bg-gray-100 h-10 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium whitespace-nowrap"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Reset Filters
                  </button>
                )}
                <button className="flex items-center justify-center px-4 py-2 border border-gray-200 h-10 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="w-4 h-4 mr-2" />
                  <span className="font-medium">Filter</span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                <motion.div 
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                >
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard 
                        product={product} 
                        onAddToCart={handleAddToCart}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-20 text-center"
                >
                  <p className="text-gray-500 text-xl">No products found matching your criteria.</p>
                  <button 
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(null);
                      setShowOnlyNewArrivals(false);
                    }}
                    className="mt-4 text-royal-blue font-bold hover:underline"
                  >
                    Clear all filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Offers Section */}
        <Offers onShowNewArrivals={() => {
          setShowOnlyNewArrivals(true);
          setSelectedCategory(null);
          handleNavigate('products');
        }} />

        {/* Contact Section */}
        <Contact />
      </main>

      <Footer />

      {/* Overlays */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemoveItem={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        onPlaceOrder={handlePlaceOrder}
      />

      {isOrderSuccessOpen && (
        <OrderSuccess onContinue={() => setIsOrderSuccessOpen(false)} />
      )}

      <WhatsAppButton />
    </div>
  );
}
