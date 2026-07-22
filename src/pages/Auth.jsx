import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import AuthIllustration from '../components/AuthIllustration.jsx';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        // If confirm email is ON in Supabase, session will be null here
        if (!data.session) {
          alert('Check your email for the confirmation link!');
          return; // Stop here, don't navigate to dashboard yet
        }
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans bg-white overflow-hidden">
      
      {/* Left Side - Interactive SVG Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#FAFAFA] items-center justify-center relative border-r border-slate-100 overflow-hidden">
        <AuthIllustration />
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12 relative min-h-screen lg:min-h-0 bg-white">
        
        <div className="max-w-[400px] w-full mx-auto">
          <h2 className="text-3xl font-black text-slate-900 mb-2">
            {isLogin ? 'BlogIT Login' : 'BlogIT Sign Up'}
          </h2>
          
          <p className="text-sm font-medium text-slate-500 mb-10 leading-relaxed">
            {isLogin 
              ? 'Hey, Enter your details to get sign in to your account' 
              : 'Hey, Enter your details to create a new account'}
          </p>

          {error && (
            <div className="mb-6 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-bold text-center border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-5">
            <div className="relative">
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-4 pr-10 py-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#FBC38D] focus:border-[#FBC38D] outline-none transition-all text-sm font-medium placeholder:text-slate-400"
                required
              />
            </div>
            
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Passcode"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-4 pr-16 py-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#FBC38D] focus:border-[#FBC38D] outline-none transition-all text-sm font-medium placeholder:text-slate-400"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] font-black text-slate-700 hover:text-slate-900 transition-colors uppercase"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 mt-2 bg-[#FBC38D] text-slate-900 rounded-xl font-bold hover:bg-[#f3b276] transition-all shadow-md disabled:opacity-50 text-sm"
            >
              {loading ? 'Processing...' : (isLogin ? 'Sign in' : 'Sign up')}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-[12px] font-medium text-slate-500">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => setIsLogin(!isLogin)} className="font-bold text-slate-900 hover:underline">
                {isLogin ? "Sign Up" : "Log In"}
              </button>
            </p>
          </div>
        </div>

        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
          <span>Copyright @BlogIT 2026</span>
          <span>|</span>
          <span>Privacy Policy</span>
        </div>

      </div>
    </div>
  );
}
