import React, { useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, User, BookOpen, Heart, Bookmark, Settings, LogOut, Asterisk } from 'lucide-react';
import { mockCategories } from '../data/mockPosts.js';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';

export default function Navbar({ onSearchClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const hoverTimeoutRef = useRef(null);
  const headerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    
    // Listen for custom event to open dropdown remotely
    const handleOpenCategories = () => setIsOpen(true);
    window.addEventListener('open-categories', handleOpenCategories);
    
    // Listen for clicks outside the header to close the dropdown
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('open-categories', handleOpenCategories);
      document.removeEventListener('mousedown', handleClickOutside);
      subscription.unsubscribe();
    };
  }, []);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    // Delay closing slightly so users can move into the dropdown naturally
    hoverTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  // The premium Apple-style cubic-bezier easing
  const springConfig = { duration: 0.4, ease: [0.16, 1, 0.3, 1] };

  // Calculate if the glass surface should be fully active
  const showGlass = scrolled || isOpen;

  return (
    <motion.header
      ref={headerRef}
      animate={{
        backgroundColor: showGlass ? 'rgba(255, 255, 255, 0.90)' : 'rgba(255, 255, 255, 0)',
        backdropFilter: showGlass ? 'blur(24px)' : 'blur(0px)',
        borderBottomColor: showGlass ? 'rgba(226, 232, 240, 0.6)' : 'rgba(226, 232, 240, 0)',
        boxShadow: showGlass ? '0 10px 40px -10px rgba(0,0,0,0.08)' : 'none'
      }}
      initial={false}
      transition={springConfig}
      className="fixed top-0 left-0 right-0 z-50 overflow-hidden border-b"
      style={{ WebkitBackdropFilter: showGlass ? 'blur(24px)' : 'blur(0px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6 relative z-10">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-1.5 group">
            <Asterisk className="w-8 h-8 text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors" strokeWidth={3} />
            <span className="font-black text-3xl tracking-tighter text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
              BlogIT
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600 h-full">
            <Link to="/" className="text-slate-900 dark:text-white hover:text-emerald-600 transition-colors">
              Home
            </Link>
            
            {/* Unified Categories Trigger */}
            <div 
              className="flex items-center h-full cursor-pointer group"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <span className={`flex items-center gap-1 transition-colors ${isOpen ? 'text-emerald-600' : 'hover:text-emerald-600'}`}>
                Categories
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={springConfig}
                >
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </motion.div>
              </span>
            </div>
            
            <Link to="/about" className="hover:text-emerald-600 transition-colors">
              About
            </Link>
          </nav>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center gap-5">
          <button
            onClick={onSearchClick}
            className="flex items-center justify-center p-2 text-slate-600 hover:text-emerald-600 hover:bg-slate-100 rounded-full transition-colors"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/create" className="hidden sm:flex items-center justify-center px-5 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 rounded-full text-sm font-bold transition-colors">
                Write a Post
              </Link>
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center hover:ring-2 hover:ring-emerald-500 hover:ring-offset-2 transition-all cursor-pointer"
              >
                <span className="text-slate-600 font-bold text-sm">
                  {user?.email ? user.email[0].toUpperCase() : 'U'}
                </span>
              </button>
            </div>
          ) : (
            <>
              <Link to="/auth" className="hidden sm:block text-sm font-bold text-slate-600 hover:text-slate-900 dark:text-white transition-colors">
                Login
              </Link>
              <Link to="/auth" className="flex items-center justify-center px-6 py-2.5 bg-slate-900 hover:bg-emerald-600 text-white rounded-full text-sm font-bold shadow-sm hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-0.5">
                Publish a Story
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Unified Dropdown Content Area */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={springConfig}
            className="w-full relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* The inner content fades and slides in slightly */}
            <motion.div
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ ...springConfig, delay: 0.05 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 pt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-6"
            >
              {mockCategories.map((cat) => (
                <Link key={cat} to={`/category/${cat}`} onClick={() => setIsOpen(false)} className="flex flex-col p-3 rounded-xl hover:bg-slate-100/60 transition-colors group/item">
                  <span className="text-sm font-bold text-slate-800 group-hover/item:text-emerald-600 transition-colors truncate">{cat}</span>
                  <span className="text-xs text-slate-500 mt-1">View articles &rarr;</span>
                </Link>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
