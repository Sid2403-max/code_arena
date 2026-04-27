import React, { useEffect } from 'react';
import { Flame, CheckCircle2, TrendingUp, Clock, Target } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {

  // Mock Real-time Activity Feed
  useEffect(() => {
    const activities = [
      'User123 just solved "Two Sum" in Python! 🔥',
      'tourist started Weekly Contest 391',
      'jiangly reached Guardian rank 🏆',
      'Alex_dev completed a 30-day streak!',
      'Sarah just passed 500 problems solved 🎉'
    ];

    const interval = setInterval(() => {
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      toast(randomActivity, {
        icon: '🟢',
        style: {
          background: '#052e16',
          border: '1px solid #10b981',
          color: '#fff',
        },
      });
    }, 15000); // Fire every 15 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Welcome back, Developer!</h1>
        <p className="text-gray-400">Here's your progress and activity overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Streak Card */}
        <div className="bg-surface/50 border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-orange-500/10 rounded-lg text-orange-500">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Current Streak</p>
            <p className="text-2xl font-bold text-white">12 Days</p>
          </div>
        </div>

        {/* Problems Solved */}
        <div className="bg-surface/50 border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-green-500/10 rounded-lg text-green-500">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Problems Solved</p>
            <p className="text-2xl font-bold text-white">148</p>
          </div>
        </div>

        {/* Rating */}
        <div className="bg-surface/50 border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Contest Rating</p>
            <p className="text-2xl font-bold text-white">1642</p>
          </div>
        </div>

        {/* Rank */}
        <div className="bg-surface/50 border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-400 font-medium">Global Rank</p>
            <p className="text-2xl font-bold text-white">Top 8%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Difficulty Stats */}
        <div className="lg:col-span-1 bg-surface/50 border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-6">Session Progress</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400 font-medium">Easy</span>
                <span className="text-gray-400">84 / 642</span>
              </div>
              <div className="w-full bg-black/50 rounded-full h-2">
                <div className="bg-emerald-400 h-2 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-amber-400 font-medium">Medium</span>
                <span className="text-gray-400">45 / 1420</span>
              </div>
              <div className="w-full bg-black/50 rounded-full h-2">
                <div className="bg-amber-400 h-2 rounded-full" style={{ width: '8%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-rose-500 font-medium">Hard</span>
                <span className="text-gray-400">19 / 602</span>
              </div>
              <div className="w-full bg-black/50 rounded-full h-2">
                <div className="bg-rose-500 h-2 rounded-full" style={{ width: '3%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-surface/50 border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Recent Activity</h2>
            <button className="text-sm text-primary hover:text-primary/80 font-medium transition-colors">View All</button>
          </div>
          
          <div className="space-y-4">
            {[
              { title: 'Two Sum', difficulty: 'Easy', color: 'text-emerald-400', time: '2 hours ago', status: 'Accepted' },
              { title: 'LRU Cache', difficulty: 'Medium', color: 'text-amber-400', time: '5 hours ago', status: 'Accepted' },
              { title: 'Merge k Sorted Lists', difficulty: 'Hard', color: 'text-rose-500', time: '1 day ago', status: 'Wrong Answer' },
              { title: 'Valid Parentheses', difficulty: 'Easy', color: 'text-emerald-400', time: '1 day ago', status: 'Accepted' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-border/50 hover:bg-black/40 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-full ${activity.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                    {activity.status === 'Accepted' ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{activity.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs">
                      <span className={`${activity.color} font-medium`}>{activity.difficulty}</span>
                      <span className="text-gray-500">{activity.time}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-sm font-medium ${activity.status === 'Accepted' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
