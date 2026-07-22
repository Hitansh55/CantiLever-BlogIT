import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HighlightedCard({ mainPost, subPosts }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="w-full h-full bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] rounded-[28px] p-6 sm:p-8 flex flex-col justify-between shadow-subtle overflow-hidden"
    >
      {/* Top Section */}
      <div className="flex justify-between items-start mb-6">
        <span className="text-emerald-900 text-xs font-bold uppercase tracking-wider">
          Category . {mainPost.category}
        </span>
        <button className="w-10 h-10 bg-emerald-100 hover:bg-white rounded-full flex items-center justify-center text-emerald-900 shadow-sm transition-all duration-300 transform hover:scale-105">
          <ArrowUpRight className="w-5 h-5" />
        </button>
      </div>

      {/* Main Post Content */}
      <Link to={`/post/${mainPost.id}`} className="mb-8 flex-1 group block">
        <h2 className="text-2xl sm:text-3xl font-black text-emerald-950 tracking-tight leading-tight mb-3 group-hover:text-emerald-700 transition-colors line-clamp-3">
          {mainPost.title}
        </h2>
        <p className="text-sm font-medium text-emerald-800 line-clamp-3">
          {mainPost.excerpt}
        </p>
      </Link>

      {/* Sub Articles */}
      <div className="flex flex-col gap-0 border-t border-emerald-900/10 pt-4">
        {subPosts.map((post, index) => (
          <Link 
            to={`/post/${post.id}`}
            key={post.id} 
            className={`group flex items-center justify-between py-3 cursor-pointer ${
              index !== subPosts.length - 1 ? 'border-b border-emerald-900/10' : ''
            }`}
          >
            <h4 className="text-sm font-bold text-emerald-950 group-hover:text-emerald-700 transition-colors truncate pr-4">
              {post.title}
            </h4>
            <ArrowUpRight className="w-4 h-4 text-emerald-700 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
