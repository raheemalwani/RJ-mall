import { useState, FormEvent, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Truck, User, Mail, MapPin, Tag, CheckCircle2, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onPlaceOrder: (details: any) => void;
}

export default function CheckoutModal({ isOpen, onClose, items, onPlaceOrder }: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
  });

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const discountInfo = useMemo(() => {
    if (!appliedCoupon) return { amount: 0, message: '' };

    let discount = 0;
    let eligibleItems = 0;

    if (appliedCoupon === 'FLASH50') {
      // 50% OFF Electronics
      items.forEach(item => {
        if (item.category === 'electronics') {
          discount += (item.price * item.quantity) * 0.5;
          eligibleItems++;
        }
      });
      return { 
        amount: discount, 
        message: eligibleItems > 0 ? '50% OFF Electronics Applied!' : 'No electronics items in cart.' 
      };
    }

    if (appliedCoupon === 'FRESH20') {
      // 20% OFF Fruits and Vegetables
      items.forEach(item => {
        if (item.category === 'fruits' || item.category === 'vegetables') {
          discount += (item.price * item.quantity) * 0.2;
          eligibleItems++;
        }
      });
      return { 
        amount: discount, 
        message: eligibleItems > 0 ? '20% OFF Fruits & Veggies Applied!' : 'No fresh produce in cart.' 
      };
    }

    if (appliedCoupon === 'SUMMER25') {
      if (subtotal >= 100) {
        discount = subtotal * 0.25;
        return { amount: discount, message: '25% OFF Sitewide Applied!' };
      }
      return { amount: 0, message: 'Order must be over $100 for this coupon.' };
    }

    return { amount: 0, message: '' };
  }, [appliedCoupon, items, subtotal]);

  const shipping = 5.00;
  const total = subtotal - discountInfo.amount + shipping;

  const handleApplyCoupon = () => {
    const validCodes = ['FLASH50', 'FRESH20', 'SUMMER25'];
    if (validCodes.includes(couponCode.toUpperCase())) {
      setAppliedCoupon(couponCode.toUpperCase());
      setCouponError(null);
    } else {
      setCouponError('Invalid or expired coupon code.');
      setAppliedCoupon(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onPlaceOrder({ ...formData, coupon: appliedCoupon, discount: discountInfo.amount });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Left: Summary */}
            <div className="md:w-1/2 bg-gray-50 p-8 overflow-y-auto">
              <h2 className="text-2xl font-display font-bold mb-6 flex items-center">
                <Truck className="w-6 h-6 mr-2 text-royal-blue" />
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-8">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white rounded-lg border overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold">{item.name}</p>
                        <p className="text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Coupon Input */}
              <div className="mb-8 p-4 bg-white rounded-2xl border border-gray-200">
                <label className="block text-sm font-bold mb-2">Discount Code</label>
                <div className="flex space-x-2">
                  <div className="relative flex-grow">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-royal-blue transition-all uppercase font-mono"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 bg-royal-blue text-white rounded-lg font-bold hover:bg-royal-blue-light transition-all text-sm"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="mt-3 flex items-center text-green-600 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    {discountInfo.message || 'Coupon Applied Successfully!'}
                  </div>
                )}
                {couponError && (
                  <div className="mt-3 flex items-center text-red-500 text-sm font-medium">
                    <AlertCircle className="w-4 h-4 mr-1.5" />
                    {couponError}
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2 text-sm md:text-base">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountInfo.amount > 0 && (
                  <div className="flex justify-between text-green-600 font-bold">
                    <span>Discount</span>
                    <span>-${discountInfo.amount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-2xl font-bold text-gray-900 pt-4 border-t mt-4">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="md:w-1/2 p-8 bg-white overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-display font-bold text-royal-blue">Shipping Details</h2>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 flex items-center">
                    <User className="w-4 h-4 mr-2 text-royal-blue" />
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-royal-blue focus:border-royal-blue outline-none transition-all"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-royal-blue" />
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-royal-blue focus:border-royal-blue outline-none transition-all"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-royal-blue" />
                    Delivery Address
                  </label>
                  <textarea
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-royal-blue focus:border-royal-blue outline-none transition-all resize-none h-32"
                    placeholder="Enter your full street address"
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-royal-blue text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-royal-blue-light transition-all shadow-lg shadow-royal-blue/20"
                >
                  <CreditCard className="w-5 h-5 mr-3" />
                  Place Order : ${total.toFixed(2)}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

