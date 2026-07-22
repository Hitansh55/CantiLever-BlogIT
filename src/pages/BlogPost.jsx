import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Heart } from 'lucide-react';
import { mockFeaturedPost, mockPosts } from '../data/mockPosts.js';
import Navbar from '../components/Navbar.jsx';

export default function BlogPost() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Find post
  const allPosts = [mockFeaturedPost, ...mockPosts];
  const post = allPosts.find((p) => p.id === id) || mockFeaturedPost;

  // If the post doesn't have custom content yet, fallback to a default content array
  const postContent = post.content || [
    { type: 'paragraph', text: 'This is a sample text about the topic. The beauty of a minimalist lifestyle lies in its intentionality. By stripping away the non-essential, we make room for what truly matters: focus, clarity, and peace of mind.' },
    { type: 'paragraph', text: 'In our modern era, we are constantly bombarded with notifications, endless feeds, and the overwhelming pressure to do more, be more, and consume more. This constant state of hyper-connectivity often leads to burnout and a profound sense of emptiness, despite having everything we supposedly need at our fingertips.' },
    { type: 'heading', text: 'Simplicity and Direction' },
    { type: 'paragraph', text: 'When you embrace simplicity, you are not just decluttering your physical space; you are decluttering your digital life and your mental landscape. Effective methods to bring more harmony and energy into your life often start with saying "no" to the noise. It is about setting boundaries that protect your time and your attention.' },
    { type: 'paragraph', text: 'Consider the impact of a quiet room. The absence of visual and auditory clutter allows your mind to rest, process, and eventually, create. This same principle applies to our schedules. When we remove the unnecessary obligations, we suddenly find the space to pursue our genuine interests.' },
    { type: 'image', url: post.coverImage, caption: 'A moment of tranquility and focus.' },
    { type: 'heading', text: 'The Psychological Impact of Clutter' },
    { type: 'paragraph', text: 'In the daily grind and overwhelming thoughts, it is easy to forget what truly makes us happy. Routine can lead us to a point where we question what brings us genuine joy and fulfillment in embracing life moments with discovering your passions.' },
    { type: 'paragraph', text: 'Psychological studies have consistently shown a direct correlation between physical clutter and elevated cortisol levels. Our brains are wired to track our environment, and when that environment is chaotic, our subconscious is constantly working overtime, leading to underlying anxiety.' },
    { type: 'quote', text: 'Vitality refers to physical, mental, and emotional well-being. The key to a life full of energy and satisfaction is discovering your true direction, unburdened by the excess.' },
    { type: 'heading', text: 'Redefining Success' },
    { type: 'paragraph', text: 'For decades, success has been measured by accumulation: more money, bigger houses, more prestigious titles. However, a growing movement is challenging this paradigm. True success, many argue, is having the freedom and time to do what you love, with the people you care about.' },
    { type: 'paragraph', text: 'This shift requires a fundamental rewiring of how we view our daily tasks. It means prioritizing deep work over shallow busywork, and valuing experiences over material possessions.' },
    { type: 'heading', text: 'Taking the First Step' },
    { type: 'paragraph', text: 'Start today. Small but significant steps lead to lasting benefits in improving your life. Begin by identifying one area of your life that feels overwhelming—be it your overflowing inbox, your overbooked calendar, or a chaotic closet.' },
    { type: 'paragraph', text: 'Apply the principle of subtraction. What can you remove today that will make tomorrow lighter? Are you ready to do something for yourself? The journey to a fuller, more intentional life begins with a single step towards less.' }
  ];

  // Extract headings for Table of Contents
  const tableOfContents = postContent
    .map((block, index) => {
      if (block.type === 'heading') {
        return { text: block.text, id: `heading-${index}` };
      }
      return null;
    })
    .filter(Boolean);

  const scrollToHeading = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 100; // 100px offset for sticky header
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-950">
      
      <Navbar onSearchClick={() => {}} />

      {/* Main Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-28 pb-10 lg:pt-32 lg:pb-16">
        
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-slate-500 mb-10">
          <Link to="/" className="hover:text-slate-900 transition-colors">Blog</Link>
          <span>&rsaquo;</span>
          <Link to={`/category/${post.category}`} className="hover:text-slate-900 transition-colors">{post.category}</Link>
          <span>&rsaquo;</span>
          <span className="text-slate-900">Article</span>
        </nav>

        {/* Split Header (Title left, Image right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-16 lg:mb-24">
          
          {/* Left: Title & Author */}
          <div className="col-span-1 lg:col-span-6 xl:col-span-5 flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-serif font-medium text-slate-900 tracking-tight leading-[1.05] mb-10">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-4">
              <img 
                src={post.author.avatar} 
                alt={post.author.name}
                className="w-12 h-12 rounded-full object-cover shadow-sm"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-[15px] font-bold text-slate-900">{post.author.name}</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-[13px] font-medium text-slate-500">Last updated on {post.publishedAt}</span>
                </div>
                <span className="text-[13px] font-medium text-slate-500 mt-0.5">{post.author.role}</span>
              </div>
            </div>
          </div>

          {/* Right: Cover Image */}
          <div className="col-span-1 lg:col-span-6 xl:col-span-7">
            <div className="aspect-[4/3] lg:aspect-[16/10] w-full rounded-[32px] overflow-hidden shadow-sm">
              <img 
                src={post.coverImage} 
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Split Body (Sidebar left, Content right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          
          {/* Left Sidebar (Sticky) */}
          <aside className="col-span-1 lg:col-span-3 xl:col-span-3 order-2 lg:order-1 hidden lg:block">
            <div className="sticky top-32 space-y-12">
              
              {/* Share */}
              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-wider text-slate-900 mb-4">Share this Article</h4>
                <div className="flex flex-col gap-3 relative">
                  <button 
                    onClick={() => setLiked(!liked)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all shadow-xs text-sm font-bold w-fit ${
                      liked 
                        ? 'bg-rose-50 border-rose-200 text-rose-600' 
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-rose-600 hover:border-rose-200'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                    {liked ? 'Liked' : 'Like this post'}
                  </button>

                  <button 
                    onClick={handleShare}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-emerald-700 hover:border-emerald-200 transition-all shadow-xs text-sm font-bold w-fit"
                  >
                    <Share2 className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Share Article'}
                  </button>

                  {/* Toast Notification */}
                  <div className={`absolute left-0 top-full mt-3 px-4 py-2 bg-slate-800 text-white text-xs font-medium rounded-lg shadow-lg whitespace-nowrap transition-all duration-300 transform ${copied ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                    Link copied to clipboard!
                  </div>
                </div>
              </div>

              {/* Table of Contents */}
              {tableOfContents.length > 0 && (
                <div className="bg-white/60 border border-slate-200/60 rounded-[24px] p-6 backdrop-blur-sm">
                  <h4 className="text-[13px] font-bold uppercase tracking-wider text-slate-900 mb-5">In this Article</h4>
                  <ul className="space-y-3.5">
                    {tableOfContents.map((heading, idx) => (
                      <li key={heading.id} className="flex items-start gap-3">
                        <span className="text-[13px] font-bold text-slate-300 tabular-nums mt-0.5">
                          {(idx + 1).toString().padStart(2, '0')}
                        </span>
                        <a 
                          href={`#${heading.id}`}
                          onClick={(e) => scrollToHeading(e, heading.id)}
                          className="text-[14px] font-medium text-slate-600 hover:text-emerald-700 transition-colors leading-snug block"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </aside>

          {/* Right Content */}
          <article className="col-span-1 lg:col-span-9 xl:col-span-7 order-1 lg:order-2">
            <div className="prose prose-lg prose-slate max-w-none prose-p:leading-[1.85] prose-p:text-slate-700 prose-headings:font-serif prose-headings:font-medium prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:underline-offset-4 hover:prose-a:text-emerald-800 prose-img:rounded-3xl">
              {postContent.map((block, index) => {
                switch (block.type) {
                  case 'paragraph':
                    return (
                      <p key={index} className="text-[17px] sm:text-[19px] mb-8 font-serif text-[#3A3A3A]">
                        {block.text}
                      </p>
                    );
                  case 'heading':
                    return (
                      <h2 
                        key={index} 
                        id={`heading-${index}`}
                        className="text-2xl sm:text-3xl font-serif mt-16 mb-6 text-slate-900 scroll-mt-32"
                      >
                        {block.text}
                      </h2>
                    );
                  case 'image':
                    return (
                      <figure key={index} className="my-14 sm:my-20">
                        <img 
                          src={block.url} 
                          alt={block.caption || "Blog content image"} 
                          className="w-full h-auto rounded-[24px] shadow-sm object-cover max-h-[600px] border border-slate-200/50"
                        />
                        {block.caption && (
                          <figcaption className="text-center text-sm text-slate-500 mt-4 font-sans font-medium">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  case 'quote':
                    return (
                      <blockquote key={index} className="my-14 pl-8 border-l-[3px] border-emerald-600 italic text-2xl sm:text-3xl font-serif text-slate-900 leading-tight">
                        "{block.text}"
                      </blockquote>
                    );
                  default:
                    return null;
                }
              })}
            </div>
          </article>
          
        </div>
      </div>
    </div>
  );
}
