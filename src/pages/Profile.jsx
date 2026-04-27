import React, { useState } from 'react';
import { Shield, LayoutDashboard, Calendar as CalendarIcon, Snowflake, Award, Zap, ChevronRight } from 'lucide-react';
import { format, subDays, isSameDay } from 'date-fns';
import toast from 'react-hot-toast';

const Profile = () => {
  // Mock data for the heatmap
  const today = new Date();
  const calendarData = Array.from({ length: 365 }).map((_, i) => {
    const date = subDays(today, 364 - i);
    // Randomize some activity for the visual effect
    const count = Math.random() > 0.7 ? Math.floor(Math.random() * 5) + 1 : 0;
    return { date, count };
  });

  const getHeatmapColor = (count) => {
    if (count === 0) return 'bg-surface';
    if (count === 1) return 'bg-emerald-900/50';
    if (count <= 3) return 'bg-emerald-600/70';
    return 'bg-emerald-400';
  };

  const handleUseFreeze = () => {
    toast.success('Streak Freeze activated! Your streak is safe for today.');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-primary/20 border-4 border-surface">
            JD
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              Jane Doe 
              <span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded text-xs font-bold uppercase flex items-center gap-1">
                <Shield className="w-3 h-3" /> Pro
              </span>
            </h1>
            <p className="text-gray-400">@janedoe • Joined April 2026</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Streak Info */}
        <div className="bg-surface/50 border border-border rounded-2xl p-6 md:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-500" /> Daily Streak
            </h2>
            <div className="text-right">
              <div className="text-2xl font-bold text-white">12 Days</div>
              <p className="text-xs text-gray-500">Current Streak</p>
            </div>
          </div>
          
          {/* Heatmap Grid */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[800px]">
              <div className="flex gap-1">
                {Array.from({ length: 52 }).map((_, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-1">
                    {Array.from({ length: 7 }).map((_, dayIdx) => {
                      const dataIndex = weekIdx * 7 + dayIdx;
                      const dayData = calendarData[dataIndex];
                      if (!dayData) return null;
                      return (
                        <div 
                          key={dayIdx} 
                          title={`${format(dayData.date, 'MMM do, yyyy')}: ${dayData.count} submissions`}
                          className={`w-3 h-3 rounded-sm ${getHeatmapColor(dayData.count)} hover:ring-2 hover:ring-white/50 transition-all cursor-pointer`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Freezes */}
        <div className="bg-surface/50 border border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
            <Snowflake className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-lg font-bold text-white mb-2">Streak Freezes</h2>
          <p className="text-gray-400 text-sm mb-6">You have <strong className="text-white">2</strong> freezes remaining this month.</p>
          <button 
            onClick={handleUseFreeze}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 rounded-xl transition-colors"
          >
            Use Freeze
          </button>
        </div>
      </div>

      {/* Badges Gallery */}
      <div>
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Award className="w-6 h-6 text-yellow-500" /> Badges
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[
            { title: 'First AC', desc: 'Solved your first problem', color: 'from-emerald-500 to-green-600', icon: '🎯' },
            { title: '7-Day Streak', desc: 'Active for a week straight', color: 'from-orange-500 to-red-600', icon: '🔥' },
            { title: 'Contest Winner', desc: 'Top 100 in a Weekly Contest', color: 'from-yellow-400 to-yellow-600', icon: '🏆' },
            { title: 'Bug Hunter', desc: 'Fixed 5 syntax errors', color: 'from-blue-500 to-indigo-600', icon: '🐛' },
            { title: 'Early Adopter', desc: 'Joined during Beta', color: 'from-purple-500 to-pink-600', icon: '🚀' },
          ].map((badge, i) => (
            <div key={i} className="bg-surface/50 border border-border rounded-2xl p-6 flex flex-col items-center text-center group hover:border-primary/50 transition-colors cursor-pointer">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                {badge.icon}
              </div>
              <h3 className="font-bold text-white text-sm mb-1">{badge.title}</h3>
              <p className="text-xs text-gray-500">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
