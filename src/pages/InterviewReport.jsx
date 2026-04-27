import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { Target, MessageSquare, Lightbulb, CheckCircle2, AlertCircle, ChevronLeft } from 'lucide-react';

const InterviewReport = () => {
  const location = useLocation();
  const { report, transcript } = location.state || {};

  if (!report) {
    return <Navigate to="/interview/setup" />;
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-amber-400';
    return 'text-rose-500';
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-4">
        <Link to="/dashboard" className="p-2 hover:bg-surface rounded-lg transition-colors text-gray-400">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-3xl font-bold text-white">Interview Evaluation Report</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Overall Score */}
        <div className="bg-surface border border-border rounded-2xl p-6 flex flex-col items-center justify-center">
          <span className="text-gray-400 font-medium mb-2">Overall Score</span>
          <div className={`text-6xl font-bold ${getScoreColor(report.overallScore)}`}>
            {report.overallScore}
          </div>
          <span className="text-sm text-gray-500 mt-2">out of 100</span>
        </div>

        {/* Ratings */}
        <div className="bg-surface border border-border rounded-2xl p-6 md:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Categorized Ratings</h3>
          <div className="space-y-4">
            <RatingBar label="Technical Depth" score={report.ratings?.TechnicalDepth || 0} icon={Target} />
            <RatingBar label="Communication" score={report.ratings?.Communication || 0} icon={MessageSquare} />
            <RatingBar label="Problem Solving" score={report.ratings?.ProblemSolving || 0} icon={Lightbulb} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Strengths */}
        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-emerald-400 mb-4">
            <CheckCircle2 className="w-5 h-5" /> What Went Well
          </h3>
          <ul className="space-y-3">
            {report.feedback?.strengths?.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-300">
                <span className="text-emerald-500 mt-1">•</span> {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-6">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-rose-400 mb-4">
            <AlertCircle className="w-5 h-5" /> Areas for Improvement
          </h3>
          <ul className="space-y-3">
            {report.feedback?.weaknesses?.map((w, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-300">
                <span className="text-rose-500 mt-1">•</span> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detailed Review */}
      <div className="bg-surface border border-border rounded-2xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-white mb-4">Detailed Review</h3>
        <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
          {report.feedback?.detailedReview}
        </p>
      </div>

      {/* Transcript Log */}
      <div className="bg-black/30 border border-border rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Interview Transcript</h3>
        <div className="space-y-6">
          {transcript?.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-xl p-4 text-sm ${
                msg.role === 'user' ? 'bg-primary/20 text-white' : 'bg-surface text-gray-300'
              }`}>
                <span className="block text-xs font-semibold mb-1 opacity-50 uppercase">
                  {msg.role === 'user' ? 'You' : 'Interviewer'}
                </span>
                {msg.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const RatingBar = ({ label, score, icon: Icon }) => (
  <div className="flex items-center justify-between gap-4">
    <div className="flex items-center gap-3 w-48 shrink-0 text-gray-300">
      <Icon className="w-4 h-4 text-primary" />
      <span className="text-sm font-medium">{label}</span>
    </div>
    <div className="flex-1 h-3 bg-black/50 rounded-full overflow-hidden">
      <div 
        className="h-full bg-primary rounded-full transition-all duration-1000"
        style={{ width: `${(score / 10) * 100}%` }}
      />
    </div>
    <span className="w-12 text-right font-mono text-sm text-gray-400">{score}/10</span>
  </div>
);

export default InterviewReport;
