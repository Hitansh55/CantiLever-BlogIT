import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function About() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900 flex flex-col font-sans selection:bg-emerald-200 selection:text-emerald-950">
      <Navbar onSearchClick={() => {}} />

      <main className="flex-1 pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-8">
          About Us
        </h1>
        <div className="prose prose-slate prose-lg max-w-none">
          <p className="lead text-xl text-slate-500 mb-6">
            Welcome to the BLOG, your premier destination for exploring the mysteries of the universe.
          </p>
          <p className="mb-6 text-slate-700">
            Our mission is to bring the cosmos closer to you. Through in-depth articles, stunning photography, and cutting-edge research updates, we strive to make space exploration, astronomy, and astrophysics accessible to everyone.
          </p>
          <p className="mb-6 text-slate-700">
            Whether you are a seasoned astrophysicist or just a curious mind looking up at the night sky, you'll find thought-provoking content that explores everything from the nearest exoplanets to the farthest edges of the observable universe.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Our Vision</h2>
          <p className="text-slate-700">
            We believe that understanding our place in the universe is one of the most profound journeys humanity can undertake. We hope to inspire the next generation of explorers, scientists, and dreamers.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
