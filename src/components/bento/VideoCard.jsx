import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function VideoCard({ post }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.3 }}
      whileHover={{ y: -4 }}
      className="group relative w-full h-full min-h-[300px] bg-[#E6D5C3] rounded-[28px] overflow-hidden shadow-subtle hover:shadow-elevated flex flex-col block"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${post.coverImage})` }}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
      </div>

      {/* Play Button Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-14 h-14 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
          <Play className="w-5 h-5 ml-1 fill-white" />
        </div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-6">
        
        {/* Top Badges */}
        <div>
          <span className="text-slate-900 text-xs font-bold uppercase tracking-wider bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm">
            Category . {post.category}
          </span>
        </div>

        {/* Bottom Text Area */}
        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-2 text-white/90 text-[11px] font-semibold tracking-wide">
            <span>{post.readTime}</span>
            <span>.</span>
            <span>{post.publishedAt}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight group-hover:text-[#F3E5D8] transition-colors">
            {post.title}
          </h2>
        </div>
      </div>
      <Link to={`/post/${post.id}`} className="absolute inset-0 block z-50" />
    </motion.div>
  );
}
