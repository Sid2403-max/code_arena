import React, { useState, useEffect } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Target, TrendingDown, BookOpen, ChevronRight, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateRevisionPlan } from '../lib/ai';

const Analytics = () => {
  const [revisionPlan, setRevisionPlan] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTag, setSelectedTag] = useState(null);

  // Mock data representing user proficiency
  const proficiencyData = [
    { subject: 'Arrays', A: 90, fullMark: 100 },
    { subject: 'Strings', A: 85, fullMark: 100 },
    { subject: 'Hash Tables', A: 80, fullMark: 100 },
    { subject: 'Two Pointers', A: 75, fullMark: 100 },
    { subject: 'Dynamic Programming', A: 25, fullMark: 100 }, // Weakness
    { subject: 'Graphs', A: 40, fullMark: 100 },
    { subject: 'Trees', A: 65, fullMark: 100 },
  ];

  // Identify weak tags (< 50% proficiency)
  const weakTags = proficiencyData.filter(d => d.A < 50);

  const handleGeneratePlan = async (tag) => {
    setSelectedTag(tag);
    setIsGenerating(true);
    try {
      const plan = await generateRevisionPlan(tag);
      setRevisionPlan(plan);
    } catch (error) {
      setRevisionPlan(`Failed to generate plan: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Performance Analytics</h1>
        <p className="text-gray-400">Identify your weak spots and let the AI generate a targeted study plan.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Proficiency Radar Chart */}
        <div className="bg-surface/50 border border-border rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" /> Topic Proficiency
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={proficiencyData}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Proficiency" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Weakness Detector */}
        <div className="bg-surface/50 border border-border rounded-2xl p-6 flex flex-col">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-rose-500" /> AI Weakness Detector
          </h2>
          
          <p className="text-gray-400 mb-6">
            We detected that your success rate is critically low (below 50%) in the following topics:
          </p>

          <div className="space-y-3 mb-6">
            {weakTags.map(tag => (
              <div key={tag.subject} className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-border">
                <span className="font-medium text-gray-200">{tag.subject}</span>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-mono text-rose-400">{tag.A}% Success</span>
                  <button 
                    onClick={() => handleGeneratePlan(tag.subject)}
                    disabled={isGenerating && selectedTag === tag.subject}
                    className="flex items-center gap-1 text-sm bg-primary/20 hover:bg-primary/30 text-primary px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {isGenerating && selectedTag === tag.subject ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fix This'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Generated Revision Plan */}
      {(isGenerating || revisionPlan) && (
        <div className="bg-surface border border-primary/30 rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-indigo-500 to-primary"></div>
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" /> Personalized Revision Plan
          </h2>
          
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
              <p>Analyzing problem patterns and generating curriculum...</p>
            </div>
          ) : (
            <div className="prose prose-invert prose-indigo max-w-none">
              <ReactMarkdown>{revisionPlan}</ReactMarkdown>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Analytics;
