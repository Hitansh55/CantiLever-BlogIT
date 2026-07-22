import React from 'react';
import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1A1A1A] flex items-center justify-center overflow-hidden relative group">
      <h1 
        className="font-black tracking-tighter text-white opacity-5 m-0 p-0 text-center w-full whitespace-nowrap select-none"
        style={{ fontSize: '32vw', lineHeight: '0.8', paddingBottom: '2vw' }}
      >
        BlogIT
      </h1>
      
      {/* Instagram Button */}
      <a 
        href="https://www.instagram.com/hitansh5_5/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/50 hover:text-white backdrop-blur-md transition-all duration-300 shadow-xl"
        title="Follow on Instagram"
      >
        <Instagram className="w-5 h-5" />
      </a>
    </footer>
  );
}
