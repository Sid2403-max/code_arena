import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Briefcase, Building2, Clock, ChevronRight } from 'lucide-react';

const InterviewSetup = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('SDE-1');
  const [companyType, setCompanyType] = useState('FAANG');
  const [duration, setDuration] = useState(30);

  const roles = ['SDE-1', 'Frontend Engineer', 'Backend Engineer', 'Full Stack Engineer', 'Hardware/IoT Engineer'];
  const companies = ['Startup', 'MNC', 'FAANG'];
  const durations = [30, 45, 60];

  const handleStart = () => {
    // Pass config via state
    navigate('/interview/session', { state: { role, companyType, duration } });
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/10 mb-4">
          <Bot className="w-8 h-8 text-indigo-400" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">AI Mock Interview</h1>
        <p className="text-xl text-gray-400">Configure your interview simulation environment</p>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-8 shadow-xl">
        <div className="space-y-8">
          {/* Role Selection */}
          <div>
            <label className="flex items-center gap-2 text-lg font-medium text-white mb-4">
              <Briefcase className="w-5 h-5 text-primary" /> Target Role
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {roles.map(r => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                    role === r 
                      ? 'bg-primary/20 border-primary text-primary' 
                      : 'bg-black/40 border-border text-gray-400 hover:border-gray-500 hover:text-gray-200'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Company Type */}
          <div>
            <label className="flex items-center gap-2 text-lg font-medium text-white mb-4">
              <Building2 className="w-5 h-5 text-primary" /> Company Type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {companies.map(c => (
                <button
                  key={c}
                  onClick={() => setCompanyType(c)}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                    companyType === c 
                      ? 'bg-primary/20 border-primary text-primary' 
                      : 'bg-black/40 border-border text-gray-400 hover:border-gray-500 hover:text-gray-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="flex items-center gap-2 text-lg font-medium text-white mb-4">
              <Clock className="w-5 h-5 text-primary" /> Duration (Minutes)
            </label>
            <div className="grid grid-cols-3 gap-3">
              {durations.map(d => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                    duration === d 
                      ? 'bg-primary/20 border-primary text-primary' 
                      : 'bg-black/40 border-border text-gray-400 hover:border-gray-500 hover:text-gray-200'
                  }`}
                >
                  {d} Mins
                </button>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-border">
            <button
              onClick={handleStart}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Start Interview Simulation <ChevronRight className="w-5 h-5" />
            </button>
            <p className="text-center text-sm text-gray-500 mt-4">
              Ensure you are in a quiet environment. The timer will start immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewSetup;
