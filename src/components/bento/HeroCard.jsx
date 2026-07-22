import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function HeroCard({ post }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4 }}
      className="group relative w-full h-[500px] lg:h-full bg-slate-100 rounded-[28px] overflow-hidden shadow-subtle hover:shadow-elevated block"
    >
      <Link to={`/post/${post.id}`} className="absolute inset-0 block">
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${post.coverImage})` }}
        />
        {/* Subtle Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
        
        {/* Top Badges */}
        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
            {post.category}
          </span>
          <span className="text-white/90 text-xs font-medium bg-black/20 backdrop-blur-md px-3.5 py-1.5 rounded-full">
            {post.publishedAt}
          </span>
        </div>

        {/* Bottom Text Area */}
        <div className="mt-auto max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-3 sm:mb-4 group-hover:text-emerald-300 transition-colors">
            {post.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-200 line-clamp-2 mb-6 max-w-xl font-medium leading-relaxed">
            {post.excerpt}
          </p>
          
          <div className="flex items-center w-fit gap-2 px-6 py-2.5 bg-white text-slate-900 rounded-full text-sm font-bold shadow-sm hover:bg-emerald-500 hover:text-white transition-all duration-300 pointer-events-none">
            Read More
            <span className="text-lg leading-none">&rarr;</span>
          </div>
        </div>
      </div>
      </Link>
    </motion.div>
  );
}
