import React, { useState } from 'react';
import { TrendingUp, Mail, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Sidebar({ trendingStories }) {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <aside className="space-y-8">
      
      {/* Trending Stories Box */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <TrendingUp className="w-4 h-4" />
          </div>
          <h3>Trending Stories</h3>
        </div>

        <div className="space-y-4">
          {trendingStories.map((story, index) => (
            <div key={story.id} className="flex gap-3 group cursor-pointer">
              <span className="font-mono font-black text-xl text-slate-300 group-hover:text-indigo-600 transition-colors w-6">
                0{index + 1}
              </span>
              <div className="flex-1 space-y-1">
                <h4 className="text-xs font-bold text-slate-800 leading-snug group-hover:text-indigo-600 transition-colors">
                  {story.title}
                </h4>
                <p className="text-[11px] font-medium text-slate-400">
                  {story.reads}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Signup Card */}
      <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white shadow-xl space-y-4">
        {/* Subtle background element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-indigo-300">
          <Mail className="w-4 h-4" />
        </div>

        <div>
          <h3 className="text-lg font-bold tracking-tight">The Cantilever Digest</h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Get 1 weekly email with curated software architecture, design systems, and engineering insights. Zero spam.
          </p>
        </div>

        {subscribed ? (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>You're subscribed! Check your inbox.</span>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="space-y-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email..."
              className="w-full px-3.5 py-2.5 bg-white/10 text-white placeholder-slate-400 rounded-xl text-xs border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-colors shadow-md"
            >
              <span>Subscribe Free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>

      {/* Topics Cloud */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="font-bold text-sm text-slate-900">Recommended Topics</h3>
        <div className="flex flex-wrap gap-2">
          {["Rust", "Distributed Systems", "TailwindCSS", "Next.js", "GraphQL", "DevOps", "UX Research", "Microservices"].map((topic) => (
            <a
              key={topic}
              href="#"
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 text-xs font-medium transition-colors"
            >
              #{topic}
            </a>
          ))}
        </div>
      </div>

    </aside>
  );
}
