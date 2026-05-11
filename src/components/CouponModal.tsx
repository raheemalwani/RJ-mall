import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Tag } from 'lucide-react';

interface CouponModalProps {
  isOpen: boolean;
  onClose: () => void;
  code: string;
  description: string;
}

export default function CouponModal({ isOpen, onClose, code, description }: CouponModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute top-0 left-0 w-full h-2 bg-royal-blue" />
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-royal-blue/5 rounded-full" />

            <div className="w-16 h-16 bg-royal-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Tag className="w-8 h-8 text-royal-blue" />
            </div>

            <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
              Coupon Generated!
            </h3>
            <p className="text-gray-500 mb-8 px-4">
              {description}
            </p>

            <div className="relative group mb-8">
              <div className="absolute inset-0 bg-royal-blue/5 rounded-2xl border-2 border-dashed border-royal-blue/20" />
              <div className="relative py-4 px-6 flex items-center justify-between">
                <span className="text-2xl font-mono font-bold tracking-widest text-royal-blue">
                  {code}
                </span>
                <button
                  onClick={handleCopy}
                  className="p-2 hover:bg-royal-blue hover:text-white rounded-lg transition-all"
                  title="Copy to clipboard"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-royal-blue text-white py-4 rounded-xl font-bold hover:bg-royal-blue-light transition-all shadow-lg active:scale-[0.98]"
            >
              Start Shopping
            </button>

            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            {copied && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full font-medium"
              >
                Code copied!
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
