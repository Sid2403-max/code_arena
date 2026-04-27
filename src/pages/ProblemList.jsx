import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Search, Tag } from 'lucide-react';
import { supabase } from '../lib/supabase';

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data, error } = await supabase.from('problems').select('*').order('id');
        if (error) throw error;
        setProblems(data || []);
      } catch (err) {
        console.error('Error fetching problems:', err);
        // Fallback mock data if Supabase fails (e.g. no connection/schema yet)
        setProblems([
          { id: '1', title: 'Two Sum', difficulty: 'Easy', tags: ['Arrays', 'Hash Table'] },
          { id: '2', title: 'LRU Cache', difficulty: 'Medium', tags: ['Design', 'Linked List'] },
          { id: '3', title: 'Merge k Sorted Lists', difficulty: 'Hard', tags: ['Linked List', 'Divide and Conquer'] },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchProblems();
  }, []);

  const getDifficultyColor = (diff) => {
    switch(diff) {
      case 'Easy': return 'text-emerald-400';
      case 'Medium': return 'text-amber-400';
      case 'Hard': return 'text-rose-500';
      default: return 'text-gray-400';
    }
  };

  const filteredProblems = problems.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Problem List</h1>
          <p className="text-gray-400">Practice your algorithms and data structures.</p>
        </div>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search problems..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-80 bg-surface/50 border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
      </div>

      <div className="bg-surface/50 border border-border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading problems...</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-black/20">
                <th className="p-4 font-medium text-gray-400 w-16 text-center">Status</th>
                <th className="p-4 font-medium text-gray-400">Title</th>
                <th className="p-4 font-medium text-gray-400 w-32">Difficulty</th>
                <th className="p-4 font-medium text-gray-400 hidden md:table-cell">Tags</th>
              </tr>
            </thead>
            <tbody>
              {filteredProblems.map((problem, idx) => (
                <tr key={problem.id} className="border-b border-border/50 hover:bg-black/20 transition-colors">
                  <td className="p-4 text-center">
                    {/* Mocking status for UI purposes */}
                    {idx === 0 ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" /> : <Circle className="w-5 h-5 text-gray-600 mx-auto" />}
                  </td>
                  <td className="p-4">
                    <Link to={`/problems/${problem.id}`} className="font-medium text-white hover:text-primary transition-colors">
                      {problem.title}
                    </Link>
                  </td>
                  <td className={`p-4 font-medium ${getDifficultyColor(problem.difficulty)}`}>
                    {problem.difficulty}
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <div className="flex flex-wrap gap-2">
                      {problem.tags?.map(tag => (
                        <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/40 text-xs text-gray-300 border border-border/50">
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProblems.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-gray-400">No problems found matching "{search}"</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProblemList;
