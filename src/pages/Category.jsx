import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import BlogCard from '../components/BlogCard.jsx';
import { mockPosts, mockFeaturedPost } from '../data/mockPosts.js';
import { supabase } from '../lib/supabase';

export default function Category() {
  const { name } = useParams();
  const [dbPosts, setDbPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase.from('posts').select('*').eq('category', name).order('published_at', { ascending: false });
      if (data && !error) {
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
          coverImage: post.cover_image || '/photos/cosmos_1807375828.jpeg'
        }));
        setDbPosts(formatted);
      }
    };
    fetchPosts();
  }, [name]);
  
  // Combine all posts to filter from
  const allPosts = [...dbPosts, mockFeaturedPost, ...mockPosts];
  
  // Find posts that match the category name
  const categoryPosts = allPosts.filter(
    post => post.category.toLowerCase() === name.toLowerCase()
  );

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900 flex flex-col font-sans selection:bg-emerald-200 selection:text-emerald-950">
      <Navbar onSearchClick={() => {}} />

      <main className="flex-1 pt-32 pb-20 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-12 border-b border-slate-200 pb-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            Category: <span className="text-emerald-600">{name}</span>
          </h1>
          <p className="text-slate-500 text-lg">
            Found {categoryPosts.length} article{categoryPosts.length !== 1 ? 's' : ''} in this category.
          </p>
        </div>

        {categoryPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-slate-400 text-lg">No articles found for this category yet.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
