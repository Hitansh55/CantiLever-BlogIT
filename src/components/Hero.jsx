import React from 'react';
import { ArrowUpRight, Clock, Heart, MessageSquare, Sparkles } from 'lucide-react';

export default function Hero({ post }) {
  if (!post) return null;

  return (
    <section className="relative pt-28 pb-12 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-tr from-indigo-200/40 via-purple-100/30 to-blue-200/40 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Eyebrow */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100/80">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Featured Publication</span>
          </div>
          <span className="text-xs font-medium text-slate-400">
            Updated Daily • Curated Engineering Insights
          </span>
        </div>

        {/* Hero Card */}
        <div className="group relative grid lg:grid-cols-12 gap-8 bg-white/70 backdrop-blur-xl p-6 sm:p-8 lg:p-10 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/50 hover:border-slate-300 transition-all duration-300">
          
          {/* Text Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-slate-900 text-white">
                  {post.category}
                </span>
                <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15] group-hover:text-indigo-600 transition-colors">
                <a href="#">{post.title}</a>
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            {/* Author & Actions Bar */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4">
              
              {/* Author Badge */}
              <div className="flex items-center gap-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-100"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{post.author.name}</h4>
                  <p className="text-[11px] font-medium text-slate-500">{post.author.role} • {post.publishedAt}</p>
                </div>
              </div>

              {/* Read Action Button */}
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-xs font-semibold shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/35 transition-all duration-200"
              >
                <span>Read Full Story</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

            </div>

          </div>

          {/* Image Thumbnail Column */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[260px] lg:min-h-[320px]">
            <img
              src={post.coverImage}
              alt={post.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60" />
          </div>

        </div>

      </div>
    </section>
  );
}
