import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CategoriesCard({ categories }) {
  // Let's take the first 9 categories to fit nicely
  const displayCategories = categories.slice(0, 9);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="w-full h-full bg-gradient-to-br from-[#E1D4FA] to-[#D0BFFF] rounded-[28px] p-6 sm:p-8 flex flex-col justify-between shadow-subtle relative overflow-hidden"
    >
      {/* Decorative Blur Circle */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/20 blur-3xl rounded-full pointer-events-none" />

      {/* Pill Buttons */}
      <div className="flex flex-wrap gap-2.5 mb-8 relative z-10">
        {displayCategories.map((category, index) => (
          <motion.button
            key={category}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 shadow-sm ${
              index % 3 === 0
                ? 'bg-[#FCF9A4] text-slate-900 hover:bg-[#F0ED98]' // Yellow accent
                : 'bg-white/80 hover:bg-white text-indigo-950'
            }`}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/* Bottom Action */}
      <div className="flex items-center justify-between relative z-10 group cursor-pointer mt-auto">
        <span className="text-sm font-black text-indigo-950 tracking-tight group-hover:text-indigo-800 transition-colors">
          View All Categories
        </span>
        <button className="w-10 h-10 bg-white hover:bg-[#FCF9A4] rounded-full flex items-center justify-center text-indigo-950 shadow-sm transition-all duration-300 transform group-hover:scale-110">
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
