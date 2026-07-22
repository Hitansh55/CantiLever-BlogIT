import React, { useState, useEffect } from 'react';
import { Bookmark, Clock, ArrowUpRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function BlogCard({ post }) {
  const [bookmarked, setBookmarked] = useState(false);
  const [liked, setLiked] = useState(false);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const checkStatus = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      setUserId(session.user.id);
      
      const { data: bData } = await supabase.from('bookmarks').select('*').eq('user_id', session.user.id).eq('post_id', post.id).maybeSingle();
      if (bData) setBookmarked(true);

      const { data: lData } = await supabase.from('likes').select('*').eq('user_id', session.user.id).eq('post_id', post.id).maybeSingle();
      if (lData) setLiked(true);
    };
    checkStatus();
  }, [post.id]);

  const isUUID = (str) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str);

  const toggleBookmark = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!userId) return; // Prompt login in real app
    
    setBookmarked(!bookmarked);
    
    if (!isUUID(post.id)) return; // Don't try to save mock posts to DB

    if (bookmarked) {
      await supabase.from('bookmarks').delete().eq('user_id', userId).eq('post_id', post.id);
    } else {
      await supabase.from('bookmarks').insert([{ user_id: userId, post_id: post.id }]);
    }
  };

  const toggleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!userId) return; // Prompt login in real app
    
    setLiked(!liked);

    if (!isUUID(post.id)) return; // Don't try to save mock posts to DB

    if (liked) {
      await supabase.from('likes').delete().eq('user_id', userId).eq('post_id', post.id);
    } else {
      await supabase.from('likes').insert([{ user_id: userId, post_id: post.id }]);
    }
  };

  return (
    <article className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300 relative block">
      
      {/* Cover Image Header */}
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase bg-white dark:bg-slate-900/90 backdrop-blur-md text-slate-900 dark:text-white border border-white/40 shadow-2xs">
            {post.category}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <button
            onClick={toggleLike}
            className={`p-2 rounded-full backdrop-blur-md transition-all relative z-10 ${
              liked
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-white dark:bg-slate-900/80 hover:bg-white dark:bg-slate-900 text-slate-700 shadow-xs'
            }`}
            aria-label="Like post"
          >
            <Heart className="w-3.5 h-3.5" fill={liked ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={toggleBookmark}
            className={`p-2 rounded-full backdrop-blur-md transition-all relative z-10 ${
              bookmarked
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-900/80 hover:bg-white dark:bg-slate-900 text-slate-700 shadow-xs'
            }`}
            aria-label="Bookmark post"
          >
            <Bookmark className="w-3.5 h-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Body Content */}
      <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          
          <div className="flex items-center text-xs font-medium text-slate-400 gap-2">
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              {post.readTime}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
            <span>{post.title}</span>
          </h3>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>

        </div>

        {/* Author Footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
            />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-800 leading-tight">
                {post.author.name}
              </span>
              <span className="text-[10px] text-slate-400">
                {post.author.role}
              </span>
            </div>
          </div>

          <div className="w-7 h-7 rounded-full bg-slate-50 dark:bg-slate-800 group-hover:bg-indigo-50 group-hover:text-indigo-600 flex items-center justify-center text-slate-400 transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

      </div>
      
      {/* Invisible link overlay covering the card, sitting below the bookmark button which is z-50 */}
      <Link to={`/post/${post.id}`} className="absolute inset-0 z-40" />
    </article>
  );
}
