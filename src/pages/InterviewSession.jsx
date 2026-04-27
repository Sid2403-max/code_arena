import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Send, Clock, AlertTriangle, Loader2, Volume2, VolumeX, Mic, MicOff } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { startMockInterview, continueMockInterview, evaluateMockInterview } from '../lib/ai';
import { supabase } from '../lib/supabase';

const InterviewSession = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { role, companyType, duration } = location.state || { role: 'SDE-1', companyType: 'FAANG', duration: 30 };
  
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [isAiTyping, setIsAiTyping] = useState(true);
  const [isEvaluating, setIsEvaluating] = useState(false);
  
  // Voice State
  const [isMuted, setIsMuted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      
      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setInput(prev => prev + ' ' + finalTranscript.trim());
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsRecording(false);
      };
      
      recognitionRef.current = recognition;
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      if (recognitionRef.current) {
        setInput(''); // Clear input before recording to avoid confusion
        recognitionRef.current.start();
        setIsRecording(true);
      } else {
        alert("Speech Recognition is not supported in this browser.");
      }
    }
  };

  const speakText = (text) => {
    if (isMuted || !window.speechSynthesis) return;
    
    window.speechSynthesis.cancel(); // Stop current speech
    
    // Clean text for speech (remove markdown)
    const cleanText = text.replace(/[*_#`~>]/g, '').trim();
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.05;
    utterance.pitch = 1;
    
    // Try to get a good English voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang.includes('en-US') && v.name.includes('Google')) || voices[0];
    if (preferredVoice) utterance.voice = preferredVoice;
    
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    // Ensure voices are loaded (Chrome quirk)
    window.speechSynthesis?.getVoices();
  }, []);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiTyping]);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      handleEndInterview();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Start Interview
  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        const response = await startMockInterview(role, companyType);
        if (mounted) {
          setMessages([{ role: 'ai', content: response }]);
          speakText(response);
          setIsAiTyping(false);
        }
      } catch (err) {
        if (mounted) {
          setMessages([{ role: 'ai', content: `Error connecting to AI: ${err.message}` }]);
          setIsAiTyping(false);
        }
      }
    };
    init();
    return () => {
      mounted = false;
      window.speechSynthesis?.cancel(); // stop speaking if unmounted
      recognitionRef.current?.stop();
    };
  }, [role, companyType]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isAiTyping || isEvaluating) return;
    
    if (isRecording) {
      toggleRecording();
    }

    const userMessage = { role: 'user', content: input.trim() };
    const newTranscript = [...messages, userMessage];
    setMessages(newTranscript);
    setInput('');
    setIsAiTyping(true);
    window.speechSynthesis?.cancel(); // stop current speech when user replies

    try {
      const aiResponse = await continueMockInterview(newTranscript, role, companyType);
      setMessages([...newTranscript, { role: 'ai', content: aiResponse }]);
      speakText(aiResponse);
    } catch (err) {
      setMessages([...newTranscript, { role: 'ai', content: `Network error: ${err.message}` }]);
    } finally {
      setIsAiTyping(false);
    }
  };

  const handleEndInterview = async () => {
    if (isEvaluating) return;
    setIsEvaluating(true);
    window.speechSynthesis?.cancel();
    if (isRecording) recognitionRef.current?.stop();

    try {
      const report = await evaluateMockInterview(messages, role, companyType);
      let interviewId = crypto.randomUUID(); 
      
      const { data, error } = await supabase.from('mock_interviews').insert([{
        role,
        company_type: companyType,
        duration,
        transcript: messages,
        report
      }]).select().single();

      if (data) {
        interviewId = data.id;
      } else if (error) {
        console.error('Supabase error:', error);
      }

      navigate(`/interview/report/${interviewId}`, { state: { report, transcript: messages } });
    } catch (err) {
      console.error(err);
      alert('Failed to evaluate interview. Please try again.');
      setIsEvaluating(false);
    }
  };

  const toggleMute = () => {
    if (!isMuted) {
      window.speechSynthesis?.cancel();
    }
    setIsMuted(!isMuted);
  };

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-border bg-surface/50 flex items-center justify-between px-6 shrink-0">
        <div>
          <h1 className="text-lg font-bold text-white flex items-center gap-2">
            Mock Interview: {role} at {companyType}
            <button 
              onClick={toggleMute}
              className={`p-1.5 rounded-full transition-colors ${isMuted ? 'bg-rose-500/20 text-rose-500' : 'bg-primary/20 text-primary'}`}
              title={isMuted ? "Unmute AI" : "Mute AI"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </h1>
          <p className="text-xs text-gray-400">Do not refresh the page</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className={`flex items-center gap-2 font-mono text-xl ${timeLeft < 300 ? 'text-rose-500 animate-pulse' : 'text-primary'}`}>
            <Clock className="w-5 h-5" />
            {formatTime(timeLeft)}
          </div>
          <button 
            onClick={handleEndInterview}
            disabled={isEvaluating}
            className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/20 rounded-lg transition-colors font-medium text-sm disabled:opacity-50"
          >
            <AlertTriangle className="w-4 h-4" />
            End Early
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && isAiTyping && (
          <div className="flex items-center justify-center h-full text-gray-500">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-5 ${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-br-none' 
                : 'bg-surface border border-border text-gray-200 rounded-bl-none'
            }`}>
              <div className="prose prose-invert max-w-none text-sm">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        
        {isAiTyping && messages.length > 0 && (
          <div className="flex justify-start">
            <div className="bg-surface border border-border rounded-2xl rounded-bl-none p-4">
              <Loader2 className="w-5 h-5 animate-spin text-primary" />
            </div>
          </div>
        )}

        {isEvaluating && (
          <div className="flex justify-center">
            <div className="bg-primary/20 border border-primary/30 text-primary rounded-xl px-6 py-3 flex items-center gap-3">
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating structured performance report...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-surface border-t border-border shrink-0">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto relative flex gap-2">
          <button
            type="button"
            onClick={toggleRecording}
            disabled={isAiTyping || isEvaluating}
            className={`p-4 rounded-xl flex items-center justify-center transition-colors disabled:opacity-50 ${
              isRecording 
                ? 'bg-rose-500 text-white animate-pulse shadow-[0_0_15px_rgba(244,63,94,0.5)]' 
                : 'bg-surface border border-border text-gray-400 hover:text-white'
            }`}
            title={isRecording ? "Stop Recording" : "Use Microphone"}
          >
            {isRecording ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isAiTyping || isEvaluating || isRecording}
              placeholder={isRecording ? "Listening..." : "Type your answer here..."}
              className={`w-full bg-black/50 border border-border rounded-xl pl-4 pr-12 py-4 text-sm text-white focus:outline-none focus:border-primary resize-none disabled:opacity-50 ${isRecording ? 'border-rose-500' : ''}`}
              rows="3"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />
            <button
              type="submit"
              disabled={!input.trim() || isAiTyping || isEvaluating}
              className="absolute right-3 bottom-3 p-2 bg-primary hover:bg-primary/90 text-white rounded-lg disabled:opacity-50 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InterviewSession;
