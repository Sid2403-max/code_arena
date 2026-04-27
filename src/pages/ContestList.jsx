import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Calendar, Users, Clock, Play } from 'lucide-react';

const ContestList = () => {
  const activeContests = [
    {
      id: 'wc-390',
      title: 'Weekly Contest 390',
      startTime: 'Started 20 mins ago',
      duration: '90 Mins',
      participants: 12450,
      status: 'Active'
    }
  ];

  const upcomingContests = [
    {
      id: 'bc-126',
      title: 'Biweekly Contest 126',
      startTime: 'Starts in 2 days',
      duration: '90 Mins',
      participants: 8430,
      status: 'Upcoming'
    }
  ];

  const pastContests = [
    {
      id: 'wc-389',
      title: 'Weekly Contest 389',
      startTime: 'Ended 1 week ago',
      duration: '90 Mins',
      participants: 28900,
      status: 'Past'
    }
  ];

  const ContestCard = ({ contest }) => (
    <div className="bg-surface/50 border border-border rounded-xl p-6 hover:border-primary/50 transition-all group relative overflow-hidden">
      {contest.status === 'Active' && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-emerald-400"></div>
      )}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{contest.title}</h3>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {contest.startTime}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {contest.duration}</span>
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {contest.participants}</span>
          </div>
        </div>
        {contest.status === 'Active' ? (
          <Link 
            to={`/contests/${contest.id}`}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 rounded-lg font-medium transition-colors"
          >
            <Play className="w-4 h-4" /> Enter Now
          </Link>
        ) : contest.status === 'Upcoming' ? (
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 text-gray-400 border border-border rounded-lg font-medium cursor-not-allowed">
            Register
          </button>
        ) : (
          <Link 
            to={`/contests/${contest.id}`}
            className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 rounded-lg font-medium transition-colors"
          >
            View Results
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Trophy className="w-8 h-8 text-yellow-500" /> Live Contests
        </h1>
        <p className="text-gray-400">Compete globally, improve your rating, and climb the leaderboard.</p>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Active Contests
        </h2>
        {activeContests.map(c => <ContestCard key={c.id} contest={c} />)}
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white">Upcoming Contests</h2>
        {upcomingContests.map(c => <ContestCard key={c.id} contest={c} />)}
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white">Past Contests</h2>
        {pastContests.map(c => <ContestCard key={c.id} contest={c} />)}
      </div>
    </div>
  );
};

export default ContestList;
