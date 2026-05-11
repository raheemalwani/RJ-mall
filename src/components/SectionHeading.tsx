import { motion } from 'motion/react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({ title, subtitle, className = '' }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${className}`}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center space-x-4 mb-4">
          <div className="h-1 w-12 bg-royal-blue rounded-full" />
          <span className="text-royal-blue font-bold tracking-widest uppercase text-xs">
            Showcase
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-gray-500 text-lg max-w-2xl">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}
