import { motion } from 'motion/react';
import { CheckCircle2, ShoppingBag, Clock, Heart } from 'lucide-react';

interface OrderSuccessProps {
  onContinue: () => void;
}

export default function OrderSuccess({ onContinue }: OrderSuccessProps) {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-royal-blue/95 backdrop-blur-md"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="relative bg-white rounded-3xl p-12 max-w-lg w-full text-center shadow-2xl"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            delay: 0.2, 
            type: 'spring', 
            stiffness: 200, 
            damping: 15 
          }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </motion.div>

        <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
          Order Placed!
        </h2>
        
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Thank you for ordering from <span className="text-royal-blue font-bold">RJ Mall</span>. Your order has been placed successfully and you will receive your order soon.
        </p>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center">
            <Clock className="w-6 h-6 text-royal-blue mb-2" />
            <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Delivery</span>
            <span className="text-sm font-bold text-gray-900">2-5 Days</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center">
            <Heart className="w-6 h-6 text-red-500 mb-2" />
            <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Status</span>
            <span className="text-sm font-bold text-gray-900">Confirmed</span>
          </div>
        </div>

        <button
          onClick={onContinue}
          className="w-full bg-royal-blue text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-royal-blue-light transition-all shadow-lg group"
        >
          <ShoppingBag className="w-5 h-5 mr-3 group-hover:animate-bounce" />
          Continue Shopping
        </button>

        <p className="mt-6 text-gray-400 text-sm italic">
          A confirmation email has been sent to your inbox.
        </p>
      </motion.div>
    </div>
  );
}
