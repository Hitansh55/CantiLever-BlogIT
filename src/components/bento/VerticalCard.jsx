import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function VerticalCard({ post }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.2 }}
      whileHover={{ y: -4 }}
      className="group relative w-full h-full min-h-[400px] lg:min-h-[600px] bg-slate-100 rounded-[28px] overflow-hidden shadow-subtle hover:shadow-elevated flex flex-col block"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${post.coverImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-slate-900/10 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-6 sm:p-8">
        
        {/* Top Badges */}
        <div className="flex flex-col gap-2 items-start">
          <span className="text-white/90 text-xs font-bold uppercase tracking-wider bg-black/20 backdrop-blur-md px-3.5 py-1.5 rounded-full">
            Category . {post.category}
          </span>
          <span className="text-white/80 text-[11px] font-medium tracking-wide">
            {post.readTime} . {post.publishedAt}
          </span>
        </div>

        {/* Bottom Text Area */}
        <div className="mt-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight group-hover:text-indigo-200 transition-colors">
            {post.title}
          </h2>
        </div>
      </div>
      <Link to={`/post/${post.id}`} className="absolute inset-0 block z-50" />
    </motion.div>
  );
}
