import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import Navbar from '../components/Navbar';
import BlogCard from '../components/BlogCard';
import { 
  FileText, Heart, Bookmark, Settings as SettingsIcon,
  Eye, Save, Edit3, Trash2, ArrowRight, X
} from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Extract tab from URL query params, default to 'overview'
  const searchParams = new URLSearchParams(location.search);
  const tabParam = searchParams.get('tab') || 'overview';
  
  const [activeTab, setActiveTab] = useState(tabParam);

  useEffect(() => {
    setActiveTab(tabParam);
  }, [tabParam]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setUser(user);
    });
  }, []);

  const handleTabChange = (tabId) => {
    navigate(`/dashboard?tab=${tabId}`);
  };

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: FileText },
    { id: 'blogs', label: 'My Blogs', icon: FileText },
    { id: 'liked', label: 'Liked Blogs', icon: Heart },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  if (!user) return null; // or loading state

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-slate-950 flex flex-col font-sans text-slate-800 selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="bg-white dark:bg-slate-900 rounded-[30px] shadow-[0_8px_40px_-12px_rgba(0,0,0,0.05)] p-6 md:p-8 flex flex-col md:flex-row gap-8 min-h-[800px]">
          
          {/* Left Sidebar */}
          <aside className="w-full md:w-[320px] flex-shrink-0 flex flex-col gap-8">
            
            {/* Profile Card */}
            <div className="flex flex-col items-center text-center p-8 bg-[#F7F8FA] dark:bg-slate-950 rounded-[24px]">
              <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-4xl mb-4 relative shadow-sm border-4 border-white overflow-hidden">
                {user.user_metadata?.avatar_url ? (
                  <img src={user.user_metadata.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  user.email ? user.email[0].toUpperCase() : 'U'
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user.user_metadata?.full_name || user.email?.split('@')[0]}</h2>
              <p className="text-sm text-slate-500 font-medium mb-6">@{user.email?.split('@')[0]}</p>
              
              <button 
                onClick={() => navigate('/dashboard?tab=settings')}
                className="w-full py-2.5 px-4 bg-white dark:bg-slate-900 border border-slate-200 hover:border-orange-200 hover:bg-orange-50 text-slate-700 hover:text-orange-600 rounded-full text-sm font-bold transition-all shadow-sm"
              >
                Edit Profile
              </button>
            </div>

            {/* Navigation Menu */}
            <nav className="flex flex-col gap-2">
              {navItems.filter(item => !item.hidden).map((item) => {
                const isActive = activeTab === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id)}
                    className={`relative flex items-center gap-4 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                      isActive 
                        ? 'text-orange-600 bg-orange-50/50' 
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:bg-slate-800'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-orange-500 rounded-r-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <Icon className={`w-5 h-5 ${isActive ? 'text-orange-500' : 'text-slate-400'}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

          </aside>

          {/* Vertical Divider */}
          <div className="hidden md:block w-px bg-slate-100"></div>

          {/* Main Content Area */}
          <main className="flex-1 flex flex-col min-w-0 pb-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1"
              >
                {activeTab === 'overview' && <OverviewTab user={user} navigate={navigate} />}
                {activeTab === 'blogs' && <BlogsTab user={user} />}
                {activeTab === 'liked' && <LikedTab user={user} />}
                {activeTab === 'bookmarks' && <BookmarksTab user={user} />}
                {activeTab === 'settings' && <SettingsContent user={user} />}
              </motion.div>
            </AnimatePresence>
          </main>

        </div>
      </main>
    </div>
  );
}

// ----------------------------------------------------------------------
// Sub-components for Tabs
// ----------------------------------------------------------------------

function OverviewTab({ user, navigate }) {
  return (
    <div className="space-y-10 pl-0 md:pl-4">
      
      {/* Top Section: Breadcrumb / Title */}
      <div className="flex items-center text-sm font-medium text-slate-400 mb-6">
        <span>Dashboard</span>
        <span className="mx-2">/</span>
        <span className="text-slate-800 font-bold">Overview</span>
      </div>

      {/* Main Info Card */}
      <div className="bg-[#F7F8FA] dark:bg-slate-950 rounded-[24px] p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">
          <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-900 shadow-sm flex items-center justify-center text-orange-600 font-bold text-3xl flex-shrink-0 overflow-hidden">
            {user.user_metadata?.avatar_url ? (
              <img src={user.user_metadata.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              user.email ? user.email[0].toUpperCase() : 'U'
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{user.user_metadata?.full_name || user.email?.split('@')[0]}</h1>
            <p className="text-slate-500 text-sm mb-6">{user.email}</p>
            <button onClick={() => navigate('/dashboard?tab=settings')} className="px-6 py-2.5 border border-slate-200 hover:border-orange-200 hover:bg-orange-50 text-slate-700 hover:text-orange-600 text-sm font-bold rounded-full transition-colors bg-white dark:bg-slate-900 shadow-sm">
              Edit Profile
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

function BlogsTab({ user }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      if (!user) return;
      const { data, error } = await supabase.from('posts').select('*').eq('user_id', user.id).order('published_at', { ascending: false });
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
        setBlogs(formatted);
      }
      setLoading(false);
    };
    fetchBlogs();
  }, [user]);

  return (
    <div className="pl-0 md:pl-4">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Blogs</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-orange-600 text-white rounded-full text-sm font-bold transition-colors">
          <Edit3 className="w-4 h-4" /> New Post
        </button>
      </div>
      
      {loading ? (
        <div className="text-slate-500 font-medium">Loading blogs...</div>
      ) : blogs.length === 0 ? (
        <div className="text-slate-500 font-medium">You haven't published any blogs yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} post={blog} />
          ))}
        </div>
      )}
    </div>
  );
}

function LikedTab({ user }) {
  const [likedPosts, setLikedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLiked = async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from('likes')
        .select(`
          post_id,
          posts (*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (data && !error) {
        const postsData = data.map(like => like.posts).filter(Boolean);
        const formatted = postsData.map(post => ({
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
        setLikedPosts(formatted);
      }
      setLoading(false);
    };
    fetchLiked();
  }, [user]);

  return (
    <div className="pl-0 md:pl-4">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Liked Blogs</h2>
      
      {loading ? (
        <div className="text-slate-500 font-medium">Loading liked blogs...</div>
      ) : likedPosts.length === 0 ? (
        <div className="text-slate-500 font-medium">You haven't liked any blogs yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {likedPosts.map((blog) => (
            <BlogCard key={blog.id} post={blog} />
          ))}
        </div>
      )}
    </div>
  );
}

function BookmarksTab({ user }) {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from('bookmarks')
        .select(`
          post_id,
          posts (*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (data && !error) {
        const postsData = data.map(b => b.posts).filter(Boolean);
        const formatted = postsData.map(post => ({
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
        setBookmarks(formatted);
      }
      setLoading(false);
    };
    fetchBookmarks();
  }, [user]);

  return (
    <div className="pl-0 md:pl-4">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Bookmarks</h2>
      
      {loading ? (
        <div className="text-slate-500 font-medium">Loading bookmarks...</div>
      ) : bookmarks.length === 0 ? (
        <div className="text-slate-500 font-medium">You haven't bookmarked any blogs yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((blog) => (
            <BlogCard key={blog.id} post={blog} />
          ))}
        </div>
      )}
    </div>
  );
}

function SettingsContent({ user }) {
  const [profileImage, setProfileImage] = useState(user.user_metadata?.avatar_url || null);
  const [displayName, setDisplayName] = useState(user.user_metadata?.full_name || user.email?.split('@')[0]);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveProfile = async () => {
    setIsSaving(true);
    await supabase.auth.updateUser({
      data: {
        full_name: displayName,
        avatar_url: profileImage
      }
    });
    setIsSaving(false);
    window.location.reload();
  };

  return (
    <div className="space-y-8 pb-20 pl-0 md:pl-4">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white dark:text-white mb-8">Settings</h2>
      
      {/* Account */}
      <section>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Account Profile</h3>
        <div className="bg-white dark:bg-slate-900 dark:bg-slate-800 rounded-[20px] p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] space-y-5">
          <div className="flex items-center gap-5 mb-2">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="w-16 h-16 rounded-full object-cover" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-2xl">
                {user.email ? user.email[0].toUpperCase() : 'U'}
              </div>
            )}
            <div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageChange} 
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-slate-50 dark:bg-slate-800 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-sm font-bold rounded-full transition-colors border border-slate-100 dark:border-slate-600"
              >
                Change Picture
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">Display Name</label>
            <input 
              type="text" 
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 dark:bg-slate-700 focus:bg-white dark:bg-slate-900 dark:focus:bg-slate-600 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm font-medium text-slate-800 dark:text-slate-100" 
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">Email Address</label>
            <input type="email" defaultValue={user.email} disabled className="w-full px-4 py-2.5 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 text-slate-400 outline-none text-sm font-medium" />
          </div>

          <button 
            onClick={saveProfile}
            disabled={isSaving}
            className="mt-4 px-6 py-2.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white rounded-full text-sm font-bold transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </section>

      {/* Danger Zone */}
      <section>
        <h3 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-4">Danger Zone</h3>
        <div className="bg-white dark:bg-slate-900 dark:bg-slate-800 rounded-[20px] p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] space-y-4 border border-rose-50 dark:border-rose-900/30">
          <button 
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.href = '/';
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-sm font-bold transition-colors"
          >
            Log Out of BlogIT
          </button>
        </div>
      </section>

    </div>
  );
}
