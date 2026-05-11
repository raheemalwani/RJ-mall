import { useState } from 'react';
import { motion } from 'motion/react';
import { Tag, Zap, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import CouponModal from './CouponModal';

interface OffersProps {
  onShowNewArrivals: () => void;
}

export default function Offers({ onShowNewArrivals }: OffersProps) {
  const [activeCoupon, setActiveCoupon] = useState<{ code: string; desc: string } | null>(null);

  const deals = [
    {
      title: "Weekend Flash Sale",
      discount: "50% OFF",
      desc: "On all electronics and kitchen items this weekend.",
      icon: <Zap className="w-10 h-10 text-yellow-500" />,
      color: "bg-amber-50",
      action: () => setActiveCoupon({ 
        code: "FLASH50", 
        desc: "Use code FLASH50 at checkout and get 50% OFF on Electronics items." 
      })
    },
    {
      title: "Freshness Guaranteed",
      discount: "Flat 20%",
      desc: "Save on your first order of organic fruits & veggies.",
      icon: <ShieldCheck className="w-10 h-10 text-green-500" />,
      color: "bg-green-50",
      action: () => setActiveCoupon({ 
        code: "FRESH20", 
        desc: "Use code FRESH20 at checkout and get 20% OFF on Fruits & Vegetables." 
      })
    },
    {
      title: "New Arrivals",
      discount: "Shop New",
      desc: "Explore the latest toys and tech collection at RJ Mall.",
      icon: <Sparkles className="w-10 h-10 text-purple-500" />,
      color: "bg-purple-50",
      action: onShowNewArrivals
    }
  ];

  return (
    <section id="offers" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative h-[400px] rounded-3xl overflow-hidden group shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop" 
              alt="Sale" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-royal-blue/40 flex flex-col justify-center p-12 text-white">
              <span className="bg-red-500 w-fit px-4 py-1 rounded-full text-sm font-bold mb-4 uppercase tracking-wider scale-110 shadow-[0_0_15px_rgba(239,68,68,0.5)]">Limited Time</span>
              <h2 className="text-5xl font-display font-bold mb-4">Summer Mega <br /> Sale is Live!</h2>
              <p className="text-xl text-white/90 mb-8">Grab your favorites before they are gone.</p>
              <button 
                onClick={() => setActiveCoupon({ 
                  code: "SUMMER25", 
                  desc: "Get 25% OFF sitewide on orders over $100 with code SUMMER25." 
                })}
                className="bg-white text-royal-blue px-8 py-3 rounded-xl font-bold w-fit hover:bg-gray-100 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] active:scale-95"
              >
                Shop the Sale
              </button>
            </div>
          </motion.div>

          <div className="space-y-6">
            <h3 className="text-3xl font-display font-bold text-gray-900 mb-8">Today's Hot Deals</h3>
            {deals.map((deal, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={deal.action}
                className={`${deal.color} p-6 rounded-2xl flex items-center space-x-6 border border-white hover:shadow-xl hover:shadow-royal-blue/5 transition-all cursor-pointer group relative overflow-hidden`}
              >
                <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="bg-royal-blue/10 rounded-full p-1">
                      <ArrowRight className="w-4 h-4 text-royal-blue" />
                   </div>
                </div>
                
                <div className="flex-shrink-0 p-4 bg-white rounded-xl shadow-sm group-hover:rotate-12 transition-transform group-hover:shadow-md">
                  {deal.icon}
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h4 className="text-lg font-bold text-gray-900">{deal.title}</h4>
                    <span className="text-royal-blue font-black flex items-center text-sm">
                      <Tag className="w-3 h-3 mr-1" />
                      {deal.discount}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-1 mb-2 text-sm">{deal.desc}</p>
                  <span className="inline-block text-xs font-bold text-royal-blue underline decoration-royal-blue/30 group-hover:decoration-royal-blue transition-all">
                    {deal.title === "New Arrivals" ? "Shop Now" : "Collect Coupon"}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <CouponModal
        isOpen={activeCoupon !== null}
        onClose={() => setActiveCoupon(null)}
        code={activeCoupon?.code || ""}
        description={activeCoupon?.desc || ""}
      />
    </section>
  );
}

