import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from 'react-resizable-panels';
import Editor from '@monaco-editor/react';
import { Clock, Trophy, Lock, Unlock, Play, FileCode2, ChevronLeft, CheckCircle2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const ContestSession = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(5400); // 90 mins
  const [code, setCode] = useState('// Write your solution here\n');
  const [activeTab, setActiveTab] = useState('problem'); // problem, leaderboard, editorial
  const [activeProblem, setActiveProblem] = useState(0);
  const [language, setLanguage] = useState('javascript');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  // Mock problems
  const problems = [
    { id: 1, title: 'A. Apple Distribution', points: 100, status: 'Solved' },
    { id: 2, title: 'B. Maximize Happiness', points: 200, status: 'Unattempted' },
    { id: 3, title: 'C. Shortest Substring', points: 400, status: 'Unattempted' },
    { id: 4, title: 'D. Minimum Operations', points: 800, status: 'Unattempted' }
  ];

  const mockLeaderboard = [
    { rank: 1, user: 'tourist', score: 1500, time: '34:12' },
    { rank: 2, user: 'jiangly', score: 1500, time: '38:45' },
    { rank: 3, user: 'You', score: 100, time: '12:05', isYou: true },
    { rank: 4, user: 'benq', score: 100, time: '14:22' },
  ];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isEnded = timeLeft <= 0 || id === 'wc-389'; // if past contest

  return (
    <div className="h-screen bg-background flex flex-col font-sans text-gray-300">
      {/* Contest Navbar */}
      <header className="h-14 border-b border-border bg-surface flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/contests" className="p-1.5 hover:bg-white/5 rounded-md transition-colors text-gray-400">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="font-bold text-white flex items-center gap-2">
            Weekly Contest 390
            <span className="px-2 py-0.5 rounded text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {isEnded ? 'Finished' : 'Live'}
            </span>
          </div>
        </div>

        {/* Timer */}
        <div className={`font-mono text-xl font-bold flex items-center gap-2 ${isEnded ? 'text-gray-500' : 'text-primary'}`}>
          <Clock className="w-5 h-5" />
          {isEnded ? '00:00:00' : formatTime(timeLeft)}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('leaderboard')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-colors text-sm font-medium ${
              activeTab === 'leaderboard' ? 'bg-primary/20 border-primary text-primary' : 'bg-surface border-border hover:bg-white/5 text-gray-400'
            }`}
          >
            <Trophy className="w-4 h-4" /> Leaderboard
          </button>
          <button 
            onClick={() => setActiveTab('editorial')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-colors text-sm font-medium ${
              activeTab === 'editorial' ? 'bg-primary/20 border-primary text-primary' : 'bg-surface border-border hover:bg-white/5 text-gray-400'
            }`}
          >
            {isEnded ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />} 
            Editorial
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 overflow-hidden">
        <PanelGroup direction={isMobile ? "vertical" : "horizontal"}>
          {/* Left Panel: Problem / Leaderboard / Editorial */}
          <Panel defaultSize={40} minSize={30} className="bg-surface border-r border-border flex flex-col">
            
            {activeTab === 'problem' && (
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Problem Selector */}
                <div className="flex gap-2 overflow-x-auto pb-2 border-b border-border/50">
                  {problems.map((p, i) => (
                    <button key={p.id} className={`shrink-0 px-4 py-2 rounded-t-lg font-medium text-sm transition-colors border-b-2 ${
                      i === 0 ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-gray-400 hover:text-gray-200'
                    }`}>
                      {['A', 'B', 'C', 'D'][i]}
                    </button>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h1 className="text-2xl font-bold text-white">1001. Apple Distribution</h1>
                    <span className="text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded text-xs font-bold">100 Points</span>
                  </div>
                  <p className="text-sm text-gray-400">Time Limit: 2.0s | Memory Limit: 256MB</p>
                </div>

                <div className="prose prose-invert max-w-none text-sm text-gray-300">
                  <p>You are given an array of integers <code>apples</code> representing the number of apples in different boxes, and an array <code>capacity</code> representing the capacity of different bags.</p>
                  <p>Find the minimum number of bags required to distribute all the apples.</p>
                  
                  <div className="bg-black/50 p-4 rounded-lg border border-border mt-6">
                    <p className="font-bold text-white mb-2">Example 1:</p>
                    <p className="font-mono text-sm">Input: apples = [1,3,2], capacity = [4,3,1,5,2]</p>
                    <p className="font-mono text-sm">Output: 2</p>
                    <p className="text-gray-400 text-xs mt-2">Explanation: We have 6 apples total. We can use bags with capacity 4 and 3.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <div className="flex-1 overflow-y-auto p-0">
                <div className="sticky top-0 bg-surface/80 backdrop-blur border-b border-border p-4 flex justify-between items-center z-10">
                  <h2 className="font-bold text-white flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-500" /> Live Standings
                  </h2>
                  <button onClick={() => setActiveTab('problem')} className="text-xs text-primary hover:underline">Back to Problem</button>
                </div>
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-500 bg-black/20 border-b border-border">
                    <tr>
                      <th className="px-6 py-3 font-medium">Rank</th>
                      <th className="px-6 py-3 font-medium">Contestant</th>
                      <th className="px-6 py-3 font-medium text-right">Score</th>
                      <th className="px-6 py-3 font-medium text-right">Finish Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockLeaderboard.map((row) => (
                      <tr key={row.rank} className={`border-b border-border/50 ${row.isYou ? 'bg-primary/10' : 'hover:bg-white/5'}`}>
                        <td className="px-6 py-4 font-mono">{row.rank}</td>
                        <td className={`px-6 py-4 font-bold ${row.isYou ? 'text-primary' : row.rank === 1 ? 'text-rose-500' : 'text-gray-200'}`}>
                          {row.user} {row.isYou && '(You)'}
                        </td>
                        <td className="px-6 py-4 text-right font-medium text-emerald-400">{row.score}</td>
                        <td className="px-6 py-4 text-right font-mono text-gray-400">{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'editorial' && (
              <div className="flex-1 overflow-y-auto p-6 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <FileCode2 className="w-6 h-6 text-primary" /> Editorial & Solutions
                  </h2>
                  <button onClick={() => setActiveTab('problem')} className="text-xs text-primary hover:underline">Back to Problem</button>
                </div>

                {!isEnded ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-black/20 rounded-2xl border border-dashed border-border">
                    <Lock className="w-12 h-12 text-gray-600 mb-4" />
                    <h3 className="text-lg font-bold text-gray-300 mb-2">Editorial is Locked</h3>
                    <p className="text-sm text-gray-500">Wait until the contest ends to view the official solution and peer code submissions.</p>
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none text-sm">
                    <h3>Approach: Greedy</h3>
                    <p>Since we want to minimize the number of bags used, we should always pick the bags with the largest capacity first. We can calculate the total number of apples, sort the capacities in descending order, and keep adding bags until we cover the total apples.</p>
                    <pre><code className="language-python">{`class Solution:
    def minimumBags(self, apples: List[int], capacity: List[int]) -> int:
        total = sum(apples)
        capacity.sort(reverse=True)
        bags = 0
        for cap in capacity:
            total -= cap
            bags += 1
            if total <= 0: return bags`}</code></pre>
                  </div>
                )}
              </div>
            )}

          </Panel>

          <PanelResizeHandle className="w-2 bg-background hover:bg-primary/50 transition-colors cursor-col-resize flex flex-col justify-center items-center">
            <div className="w-1 h-8 bg-border rounded-full" />
          </PanelResizeHandle>

          {/* Right Panel: Editor */}
          <Panel defaultSize={60} minSize={30} className="flex flex-col">
            <div className="h-10 border-b border-border bg-[#1e1e1e] flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-4">
                <select className="bg-transparent text-sm text-gray-300 focus:outline-none cursor-pointer">
                  <option value="python">Python 3</option>
                  <option value="cpp">C++</option>
                  <option value="java">Java</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-medium transition-colors">
                  <Play className="w-3 h-3" /> Run
                </button>
                <button className="flex items-center gap-1.5 px-4 py-1 rounded bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-colors">
                  Submit
                </button>
              </div>
            </div>
            
            <div className="flex-1 relative min-h-0 overflow-hidden">
              <Editor
                height="100%"
                language="python"
                theme="vs-dark"
                value={code}
                onChange={setCode}
                options={{ minimap: { enabled: false }, fontSize: 14, fontFamily: "monospace" }}
              />
            </div>
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
};

export default ContestSession;
