import React, { useState } from 'react';
import { Database, Plus, Trash2, CalendarClock, Users, BarChart } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('problems'); // problems, contests, analytics

  const handleSaveProblem = (e) => {
    e.preventDefault();
    toast.success('Problem saved to database!');
    e.target.reset();
  };

  const handleScheduleContest = (e) => {
    e.preventDefault();
    toast.success('Contest scheduled successfully!');
    e.target.reset();
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Database className="w-8 h-8 text-primary" /> Admin Control Panel
        </h1>
        <p className="text-gray-400">Manage platform content, schedule contests, and view high-level analytics.</p>
      </div>

      <div className="flex gap-4 border-b border-border mb-8">
        {[
          { id: 'problems', label: 'Manage Problems', icon: Database },
          { id: 'contests', label: 'Schedule Contests', icon: CalendarClock },
          { id: 'analytics', label: 'Platform Analytics', icon: BarChart },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 font-medium text-sm transition-colors border-b-2 ${
              activeTab === tab.id 
                ? 'border-primary text-primary' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-surface/50 border border-border rounded-2xl p-8">
        {activeTab === 'problems' && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6">Add New Problem</h2>
            <form onSubmit={handleSaveProblem} className="space-y-6 max-w-3xl">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Problem Title</label>
                <input required type="text" className="w-full bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none" placeholder="e.g. Two Sum" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Difficulty</label>
                  <select className="w-full bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none">
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Tags (Comma separated)</label>
                  <input type="text" className="w-full bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none" placeholder="Arrays, Hash Table" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Problem Description (Markdown)</label>
                <textarea required rows="6" className="w-full bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none resize-none" placeholder="Given an array of integers..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Test Cases (JSON)</label>
                <textarea required rows="4" className="w-full font-mono text-sm bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none resize-none" placeholder='[{"input": "[2,7,11,15], 9", "output": "[0,1]"}]'></textarea>
              </div>
              <button type="submit" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-bold transition-colors">
                <Plus className="w-5 h-5" /> Save Problem
              </button>
            </form>
          </div>
        )}

        {activeTab === 'contests' && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6">Schedule Contest</h2>
            <form onSubmit={handleScheduleContest} className="space-y-6 max-w-3xl">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Contest Title</label>
                <input required type="text" className="w-full bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none" placeholder="e.g. Weekly Contest 391" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Start Time (UTC)</label>
                  <input required type="datetime-local" className="w-full bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Duration (Minutes)</label>
                  <input required type="number" defaultValue="90" className="w-full bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Select Problems (IDs)</label>
                <input required type="text" className="w-full bg-black/50 border border-border rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none" placeholder="UUIDs separated by comma" />
              </div>
              <button type="submit" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-bold transition-colors">
                <CalendarClock className="w-5 h-5" /> Schedule Contest
              </button>
            </form>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6">Platform Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-black/30 border border-border rounded-xl p-6">
                <p className="text-sm text-gray-400 font-medium mb-1">Total Registered Users</p>
                <p className="text-3xl font-bold text-white">12,450</p>
              </div>
              <div className="bg-black/30 border border-border rounded-xl p-6">
                <p className="text-sm text-gray-400 font-medium mb-1">Active Pro Subscriptions</p>
                <p className="text-3xl font-bold text-emerald-400">3,120</p>
              </div>
              <div className="bg-black/30 border border-border rounded-xl p-6">
                <p className="text-sm text-gray-400 font-medium mb-1">Total Submissions</p>
                <p className="text-3xl font-bold text-primary">894,200</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
