import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from 'react-resizable-panels';
import Editor from '@monaco-editor/react';
import Confetti from 'react-confetti';
import ReactMarkdown from 'react-markdown';
import { 
  Play, Send, ChevronLeft, Terminal, LayoutList, Loader2, Bot, Lightbulb, Code, BookOpen, Target, Users
} from 'lucide-react';
import toast from 'react-hot-toast';
import { runCode } from '../lib/judge0';
import { supabase } from '../lib/supabase';
import { explainProblem, getHint, analyzeError, generateOptimalSolution } from '../lib/ai';

const ProblemSolve = () => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Drawer State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('console'); // 'console' | 'ai'
  
  // Responsive State
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Console State
  const [consoleOutput, setConsoleOutput] = useState('');
  
  // AI Coach State
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);
  const [isSolved, setIsSolved] = useState(false);

  const [showConfetti, setShowConfetti] = useState(false);
  
  const storageKey = `codearena-code-${id}-${language}`;

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const { data, error } = await supabase.from('problems').select('*').eq('id', id).single();
        if (error) throw error;
        setProblem(data);
      } catch (err) {
        console.error(err);
        setProblem({
          title: 'Two Sum',
          difficulty: 'Easy',
          content: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.',
          constraints: '2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9',
          test_cases: [{ input: '[2,7,11,15]\n9', output: '[0,1]' }]
        });
      }
    };
    fetchProblem();
  }, [id]);

  useEffect(() => {
    const savedCode = localStorage.getItem(storageKey);
    if (savedCode) {
      setCode(savedCode);
    } else {
      const boilerplates = {
        javascript: 'function solve(input) {\n  // Your code here\n}',
        python: 'def solve(input):\n    # Your code here\n    pass',
        java: 'class Solution {\n    public void solve(String input) {\n        // Your code here\n    }\n}',
        cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your code here\n    return 0;\n}'
      };
      setCode(boilerplates[language] || '');
    }
  }, [language, storageKey]);

  const handleEditorChange = (value) => {
    setCode(value);
    localStorage.setItem(storageKey, value);
  };

  const openDrawer = (tab) => {
    setActiveTab(tab);
    setDrawerOpen(true);
  };

  const handleRun = async () => {
    setIsRunning(true);
    openDrawer('console');
    setConsoleOutput('Running sample test cases...\n');
    
    try {
      const result = await runCode(code, language, problem?.test_cases || []);
      setConsoleOutput((prev) => prev + `\nStatus: ${result?.status?.description || 'Unknown'}\n`);
      if (result.compile_output) setConsoleOutput((prev) => prev + `\nCompile Output:\n${result.compile_output}`);
      if (result.stdout) setConsoleOutput((prev) => prev + `\nStandard Output:\n${result.stdout}`);
      if (result.stderr) setConsoleOutput((prev) => prev + `\nStandard Error:\n${result.stderr}`);
    } catch (err) {
      setConsoleOutput((prev) => prev + `\nError executing code: ${err.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    openDrawer('console');
    setConsoleOutput('Submitting code for final evaluation...\n');
    setIsSolved(false);
    
    try {
      const result = await runCode(code, language, problem?.test_cases || []);
      const statusDesc = result?.status?.description || 'Unknown';
      
      setConsoleOutput((prev) => prev + `\nFinal Status: ${statusDesc}\n`);
      if (result.stdout) setConsoleOutput((prev) => prev + `\nOutput:\n${result.stdout}`);
      
      if (result?.status?.id === 3) { // Accepted
        setIsSolved(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
        
        await supabase.from('submissions').insert([{
          problem_id: id,
          code: code,
          language: language,
          status: 'Accepted',
          runtime: result.time ? parseFloat(result.time) * 1000 : 0,
          memory: result.memory || 0,
        }]);
      } else {
        // Wrong Answer or Error -> Auto Trigger AI Analysis
        openDrawer('ai');
        handleAiAction('analyze', result);
      }
    } catch (err) {
      setConsoleOutput((prev) => prev + `\nSubmission Error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- AI ACTIONS ---
  const handleAiAction = async (actionType, runResult = null) => {
    setIsAiLoading(true);
    setAiResponse('');
    
    try {
      let response = '';
      if (actionType === 'explain') {
        response = await explainProblem(problem.title, problem.content);
      } else if (actionType === 'hint') {
        const nextLevel = Math.min(hintLevel + 1, 3);
        setHintLevel(nextLevel);
        response = await getHint(problem.title, problem.content, nextLevel);
      } else if (actionType === 'analyze') {
        const output = runResult 
          ? (runResult.stderr || runResult.compile_output || runResult.stdout || 'Wrong Answer') 
          : consoleOutput;
        response = await analyzeError(problem.title, code, language, output, problem.test_cases);
      } else if (actionType === 'optimal') {
        response = await generateOptimalSolution(problem.title, code, language);
      }
      setAiResponse(response);
    } catch (error) {
      setAiResponse(`Failed to connect to AI Coach: ${error.message}`);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleShareSession = () => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('room')) {
      url.searchParams.set('room', crypto.randomUUID());
      window.history.replaceState({}, '', url.toString());
    }
    navigator.clipboard.writeText(url.toString());
    toast.success('Session Link copied! Send to a friend to pair program.', { icon: '🔗' });
  };

  if (!problem) return <div className="p-8 text-center text-gray-400">Loading problem...</div>;

  return (
    <div className="h-screen flex flex-col bg-background text-gray-300">
      {showConfetti && <Confetti recycle={false} numberOfPieces={500} />}
      
      {/* Top Bar */}
      <header className="h-14 border-b border-border bg-surface/50 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/problems" className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-gray-400">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <LayoutList className="w-5 h-5 text-primary" />
            <span className="font-semibold text-white">{problem.title}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full bg-black/40 border border-border ${
              problem.difficulty === 'Easy' ? 'text-emerald-400' : 
              problem.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-500'
            }`}>
              {problem.difficulty}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleShareSession}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20 transition-colors font-medium text-sm"
          >
            <Users className="w-4 h-4" />
            Share Session
          </button>
          <button 
            onClick={() => openDrawer('ai')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20 transition-colors font-medium text-sm"
          >
            <Bot className="w-4 h-4" />
            AI Tutor
          </button>
          <button 
            onClick={handleRun}
            disabled={isRunning || isSubmitting}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-surface hover:bg-white/10 border border-border transition-colors font-medium text-sm disabled:opacity-50"
          >
            {isRunning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 text-emerald-400" />}
            Run
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isRunning || isSubmitting}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20 transition-colors font-medium text-sm disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Submit
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 overflow-hidden">
        <PanelGroup direction={isMobile ? "vertical" : "horizontal"}>
          {/* Left Pane - Problem Details */}
          <Panel defaultSize={40} minSize={20} className="bg-surface/30 border-r border-border overflow-y-auto p-6">
            <h1 className="text-2xl font-bold text-white mb-6">{problem.title}</h1>
            
            <div className="prose prose-invert max-w-none mb-8">
              <p className="whitespace-pre-wrap">{problem.content}</p>
            </div>

            <div className="space-y-6">
              {problem.test_cases?.map((tc, idx) => (
                <div key={idx} className="space-y-2">
                  <h3 className="font-medium text-white">Example {idx + 1}:</h3>
                  <div className="bg-black/40 border border-border/50 rounded-lg p-4 font-mono text-sm space-y-2">
                    <div><span className="text-gray-500">Input:</span> {tc.input}</div>
                    <div><span className="text-gray-500">Output:</span> {tc.output}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-2">
              <h3 className="font-medium text-white">Constraints:</h3>
              <div className="bg-black/40 border border-border/50 rounded-lg p-4 font-mono text-sm">
                <ul className="list-disc pl-4 space-y-1">
                  {problem.constraints?.split('\n').map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            </div>
          </Panel>

          <PanelResizeHandle className="w-2 bg-border/50 hover:bg-primary/50 transition-colors cursor-col-resize flex items-center justify-center">
            <div className="w-1 h-8 bg-gray-500/50 rounded-full" />
          </PanelResizeHandle>

          {/* Right Pane - Editor & Drawer */}
          <Panel defaultSize={60} minSize={30} className="flex flex-col">
            <div className="h-10 border-b border-border bg-surface/50 flex items-center px-4 shrink-0">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-black/50 border border-border rounded-md px-3 py-1 text-sm text-gray-300 focus:outline-none focus:border-primary/50 cursor-pointer"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python 3</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>
            </div>
            
            <div className="flex-1 relative min-h-0 overflow-hidden">
              <Editor
                height="100%"
                language={language === 'cpp' ? 'cpp' : language}
                theme="vs-dark"
                value={code}
                onChange={handleEditorChange}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  padding: { top: 16 },
                  scrollBeyondLastLine: false,
                }}
              />
            </div>

            {/* Bottom Drawer (Console / AI) */}
            {drawerOpen && (
              <div className="h-80 border-t border-border bg-[#121212] flex flex-col shrink-0 relative">
                {/* Tabs */}
                <div className="h-10 bg-surface/80 border-b border-border flex items-center justify-between px-2 shrink-0">
                  <div className="flex h-full">
                    <button 
                      onClick={() => setActiveTab('console')}
                      className={`px-4 flex items-center gap-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'console' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
                    >
                      <Terminal className="w-4 h-4" />
                      Console
                    </button>
                    <button 
                      onClick={() => setActiveTab('ai')}
                      className={`px-4 flex items-center gap-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'ai' ? 'border-indigo-400 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
                    >
                      <Bot className="w-4 h-4" />
                      AI Coach
                    </button>
                  </div>
                  <button onClick={() => setDrawerOpen(false)} className="text-gray-500 hover:text-white px-3">✕</button>
                </div>
                
                {/* Content */}
                <div className="flex-1 overflow-auto">
                  {activeTab === 'console' ? (
                    <div className="p-4 font-mono text-sm whitespace-pre-wrap text-gray-300">
                      {consoleOutput || 'Ready to run test cases.'}
                    </div>
                  ) : (
                    <div className="p-6 flex flex-col gap-6">
                      {/* AI Action Buttons */}
                      <div className="flex flex-wrap gap-3">
                        <button 
                          onClick={() => handleAiAction('explain')}
                          disabled={isAiLoading}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface hover:bg-white/10 border border-border text-sm font-medium transition-colors disabled:opacity-50"
                        >
                          <BookOpen className="w-4 h-4 text-blue-400" /> Explain Problem
                        </button>
                        <button 
                          onClick={() => handleAiAction('hint')}
                          disabled={isAiLoading}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface hover:bg-white/10 border border-border text-sm font-medium transition-colors disabled:opacity-50"
                        >
                          <Lightbulb className="w-4 h-4 text-amber-400" /> Give a Hint {hintLevel > 0 && `(${hintLevel}/3)`}
                        </button>
                        <button 
                          onClick={() => handleAiAction('analyze')}
                          disabled={isAiLoading || !consoleOutput}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface hover:bg-white/10 border border-border text-sm font-medium transition-colors disabled:opacity-50"
                          title="Run code first to analyze errors"
                        >
                          <Code className="w-4 h-4 text-rose-400" /> Analyze My Code
                        </button>
                        {isSolved && (
                          <button 
                            onClick={() => handleAiAction('optimal')}
                            disabled={isAiLoading}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 text-sm font-medium transition-colors disabled:opacity-50 ml-auto"
                          >
                            <Target className="w-4 h-4" /> View Optimal Approach
                          </button>
                        )}
                      </div>

                      {/* AI Response Area */}
                      <div className="bg-black/30 border border-border/50 rounded-xl p-6 min-h-32">
                        {isAiLoading ? (
                          <div className="flex items-center justify-center h-full gap-3 text-indigo-400">
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span className="animate-pulse font-medium">Coach is thinking...</span>
                          </div>
                        ) : aiResponse ? (
                          <div className="prose prose-invert prose-indigo max-w-none text-sm leading-relaxed">
                            <ReactMarkdown>{aiResponse}</ReactMarkdown>
                          </div>
                        ) : (
                          <div className="text-center text-gray-500 flex flex-col items-center justify-center h-full">
                            <Bot className="w-8 h-8 mb-2 opacity-50" />
                            <p>Select an action above to get personalized AI coaching.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
};

export default ProblemSolve;
