import { ArrowRight, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onShopNow: () => void;
  onViewOffers: () => void;
}

export default function Hero({ onShopNow, onViewOffers }: HeroProps) {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1920&auto=format&fit=crop"
          alt="Grocery Mart"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-royal-blue/90 to-royal-blue/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white/20 backdrop-blur-sm text-sm font-semibold tracking-wider uppercase">
              Welcome to RJ Mall
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              Shop Smarter, <br />
              <span className="text-white bg-clip-text">Live Better</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-lg">
              Premium quality products from all categories delivered to your doorstep. Experience the best shopping at RJ Mall.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={onShopNow}
                className="group flex items-center justify-center bg-white text-royal-blue px-8 py-4 rounded-xl font-bold transition-all hover:bg-gray-100 hover:scale-105 shadow-xl hover:shadow-white/20"
              >
                Start Shopping
                <ShoppingBag className="ml-2 w-5 h-5 group-hover:animate-bounce" />
              </button>
              <button 
                onClick={onViewOffers}
                className="flex items-center justify-center border-2 border-white/40 bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold transition-all hover:bg-white/20 hover:scale-105 active:scale-95 shadow-lg group"
              >
                View Offers
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements Animation */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute right-10 bottom-20 hidden lg:block opacity-20 pointer-events-none"
      >
        <div className="w-64 h-64 bg-white rounded-full blur-3xl" />
      </motion.div>
    </section>
  );
}
