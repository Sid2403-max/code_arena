import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Code2, LayoutDashboard, Search, Trophy, 
  User, Bot, Menu, X, ChevronLeft, ChevronRight 
} from 'lucide-react';

const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Analytics', href: '/dashboard/analytics', icon: Trophy }, 
    { name: 'Problems', href: '/problems', icon: Code2 },
    { name: 'Contests', href: '/contests', icon: Trophy },
    { name: 'AI Mock Interview', href: '/interview/setup', icon: Bot },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Pricing & Billing', href: '/pricing', icon: Code2 }, // Using Code2 as fallback icon
    { name: 'Admin Panel', href: '/admin', icon: LayoutDashboard }, // Using LayoutDashboard as fallback icon
  ];

  return (
    <div className="min-h-screen bg-background text-gray-300 flex flex-col">
      {/* Top Navbar */}
      <header className="h-16 border-b border-border bg-surface/50 backdrop-blur-md flex items-center justify-between px-4 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-400" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <Code2 className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg text-white">CodeArena</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search problems..." 
              className="bg-black/50 border border-border rounded-full pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:border-primary/50 transition-colors w-64"
            />
          </div>
          <div className="flex items-center gap-3 pl-4 border-l border-border">
            <Link to="/auth" className="text-sm font-medium hover:text-white transition-colors">Log in</Link>
            <Link to="/auth" className="text-sm font-medium bg-white text-black px-4 py-1.5 rounded-full hover:bg-gray-200 transition-colors">Sign up</Link>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside 
          className={`border-r border-border bg-surface/30 transition-all duration-300 ${
            sidebarOpen ? 'w-64' : 'w-0 opacity-0 overflow-hidden'
          }`}
        >
          <nav className="p-4 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary/10 text-primary font-medium' 
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
