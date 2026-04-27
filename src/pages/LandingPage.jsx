import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Zap, BrainCircuit, Target, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background text-gray-200 selection:bg-primary/30">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Code2 className="w-6 h-6 text-primary" />
          <span className="font-bold text-xl text-white tracking-tight">CodeArena</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/auth" className="text-sm font-medium hover:text-white transition-colors">Log in</Link>
          <Link to="/auth" className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">Sign up</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-20 lg:py-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
          <Zap className="w-4 h-4" />
          <span>The next generation of competitive programming</span>
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 max-w-4xl">
          Master algorithms with an <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">AI Coaching Engine</span>
        </h1>
        
        <p className="text-lg lg:text-xl text-gray-400 mb-10 max-w-2xl">
          Level up your coding skills with personalized AI feedback, curated problem sets, and a global leaderboard. Built for developers who want to win.
        </p>

        <div className="flex items-center gap-4 justify-center mb-20">
          <Link to="/problems" className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors">
            Start Coding <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="#features" className="flex items-center gap-2 bg-surface text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 border border-border transition-colors">
            Explore Features
          </Link>
        </div>

        {/* Bento Grid Feature Showcase */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <div className="col-span-1 md:col-span-2 bg-surface/50 border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <BrainCircuit className="w-32 h-32 text-primary" />
            </div>
            <BrainCircuit className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">AI Mock Interviews</h3>
            <p className="text-gray-400 max-w-md">
              Simulate real tech interviews with our conversational AI. Get real-time hints, complexity analysis, and edge-case suggestions while you code.
            </p>
          </div>
          
          <div className="col-span-1 bg-surface/50 border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors">
            <Target className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Targeted Practice</h3>
            <p className="text-gray-400">
              Stop grinding blindly. Our engine analyzes your weak spots and curates problem sets to maximize your growth.
            </p>
          </div>

          <div className="col-span-1 bg-surface/50 border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors">
            <Zap className="w-8 h-8 text-amber-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Lightning Fast</h3>
            <p className="text-gray-400">
              Run code in ms with our optimized execution engine supporting Python, Java, C++, and more.
            </p>
          </div>

          <div className="col-span-1 md:col-span-2 bg-surface/50 border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors">
            <div className="flex flex-col h-full justify-center">
              <h3 className="text-2xl font-bold text-white mb-2">Global Leaderboard</h3>
              <p className="text-gray-400 max-w-md">
                Compete in weekly contests, climb the ranks, and earn exclusive badges to showcase on your developer profile.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
