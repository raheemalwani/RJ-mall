import { Category } from '../types';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
  onClick: (id: string) => void;
  key?: string | number;
}

export default function CategoryCard({ category, onClick }: CategoryCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-lg cursor-pointer"
      onClick={() => onClick(category.id)}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-115 group-hover:rotate-1"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop';
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-royal-blue/90 via-royal-blue/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl font-display font-bold text-white mb-1">
          {category.name}
        </h3>
        <p className="text-white/80 text-sm mb-4 line-clamp-1">
          {category.description}
        </p>
        <button className="flex items-center text-white font-semibold text-sm group-hover:translate-x-2 transition-transform">
          Explore Now
          <ArrowRight className="ml-2 w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
