import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import SearchModal from '../components/SearchModal.jsx';

import HeroCard from '../components/bento/HeroCard.jsx';
import HighlightedCard from '../components/bento/HighlightedCard.jsx';
import VerticalCard from '../components/bento/VerticalCard.jsx';
import VideoCard from '../components/bento/VideoCard.jsx';
import BlogCard from '../components/BlogCard.jsx';

import { mockCategories, mockFeaturedPost, mockPosts } from '../data/mockPosts.js';

export default function Home() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [dbPosts, setDbPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase.from('posts').select('*').order('published_at', { ascending: false });
      if (data && !error) {
        // Format DB posts to match the mock structure
        const formatted = data.map(post => ({
          id: post.id,
          title: post.title,
          excerpt: post.excerpt,
          category: post.category,
          readTime: post.read_time,
          publishedAt: new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          author: {
            name: post.author_name,
            role: post.author_role || 'Contributor',
            avatar: post.author_avatar || `https://ui-avatars.com/api/?name=${post.author_name}&background=random`
          },
          coverImage: post.cover_image || '/photos/cosmos_1807375828.jpeg' // fallback image
        }));
        setDbPosts(formatted);
      }
    };
    fetchPosts();
  }, []);

  // Merge dynamic DB posts with mock posts
  const allPosts = [...dbPosts, mockFeaturedPost, ...mockPosts];
  
  // Group posts by category
  const postsByCategory = allPosts.reduce((acc, post) => {
    if (!acc[post.category]) {
      acc[post.category] = [];
    }
    acc[post.category].push(post);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900 dark:text-white flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1 pt-28 pb-20">
        
        {/* Bento Grid Layout Section */}
        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 auto-rows-fr">
            
            {/* Hero Card (Large Left) - Spans 2 cols & 2 rows on XL */}
            <div className="col-span-1 md:col-span-2 xl:col-span-2 xl:row-span-2 h-[500px] xl:h-[auto]">
              <HeroCard post={mockFeaturedPost} />
            </div>

            {/* Highlighted Card (Top Middle) - Spans 1 col, 1 row */}
            <div className="col-span-1 xl:col-span-1 h-[400px] xl:h-[450px]">
              <HighlightedCard 
                mainPost={mockPosts[0]} 
                subPosts={mockPosts.slice(1, 3)} 
              />
            </div>

            {/* Vertical Card (Rightmost) - Spans 1 col, 2 rows on XL */}
            <div className="col-span-1 md:col-span-2 xl:col-span-1 xl:row-span-2 h-[500px] xl:h-[auto]">
              <VerticalCard post={mockPosts[3]} />
            </div>

            {/* Video Card (Bottom Middle) - Spans 1 col, 1 row */}
            <div className="col-span-1 xl:col-span-1 h-[400px] xl:h-[450px]">
              <VideoCard post={mockPosts[4] || mockPosts[1]} />
            </div>

            
          </div>

        </section>

        {/* Blog Feed Section Grouped by Categories */}
        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-12 gap-y-16">
            {Object.entries(postsByCategory).slice(0, 4).map(([category, posts]) => (
              <div key={category} className="flex flex-col">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {category}
                  </h2>
                  <a href={`/category/${category}`} className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                    View All &rarr;
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
                  {posts.slice(0, 2).map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 flex justify-center">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                // Give it a tiny delay to allow scrolling to start before opening
                setTimeout(() => window.dispatchEvent(new CustomEvent('open-categories')), 300);
              }}
              className="px-8 py-4 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-emerald-600 transition-all shadow-lg hover:shadow-emerald-500/25 transform hover:-translate-y-1"
            >
              Explore More Categories
            </button>
          </div>

        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        posts={[mockFeaturedPost, ...mockPosts]}
      />

    </div>
  );
}
