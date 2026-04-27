import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Shield, Zap, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

const Pricing = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = () => {
    setIsProcessing(true);
    // Mock Razorpay/Stripe checkout delay
    setTimeout(() => {
      setIsProcessing(false);
      toast.success('Payment successful! Welcome to CodeArena Pro.');
      navigate('/billing');
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 text-primary" /> Upgrade Your Journey
        </h1>
        <p className="text-xl text-gray-400">Unlock your true potential with advanced AI coaching and unlimited features.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Tier */}
        <div className="bg-surface/50 border border-border rounded-2xl p-8 flex flex-col">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Hacker</h2>
            <div className="text-4xl font-bold text-white mb-2">$0<span className="text-lg text-gray-500 font-normal">/mo</span></div>
            <p className="text-sm text-gray-400">Everything you need to start your coding journey.</p>
          </div>

          <div className="flex-1 space-y-4 mb-8">
            {[
              '10 Problem Submissions / day',
              '2 AI Mock Interviews / month',
              'Basic Public Contests',
              'Community Editorials'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-gray-500" /> {feature}
              </div>
            ))}
          </div>

          <button className="w-full py-3 rounded-xl border border-border text-white font-bold hover:bg-white/5 transition-colors">
            Current Plan
          </button>
        </div>

        {/* Pro Tier */}
        <div className="bg-primary/5 border border-primary/30 rounded-2xl p-8 flex flex-col relative overflow-hidden shadow-2xl shadow-primary/10">
          <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            MOST POPULAR
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" /> Pro
            </h2>
            <div className="text-4xl font-bold text-white mb-2">$15<span className="text-lg text-primary/70 font-normal">/mo</span></div>
            <p className="text-sm text-gray-400">Unlimited access to AI tools for serious competitors.</p>
          </div>

          <div className="flex-1 space-y-4 mb-8">
            {[
              'Unlimited Problem Submissions',
              'Unlimited AI Mock Interviews',
              'AI Weakness Detector & Heatmaps',
              'Personalized 7-Day Revision Plans',
              'Priority Contest Server Queue',
              'Premium Pro Badge'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-white font-medium">
                <Zap className="w-5 h-5 text-primary" /> {feature}
              </div>
            ))}
          </div>

          <button 
            onClick={handleCheckout}
            disabled={isProcessing}
            className="w-full py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isProcessing ? 'Processing Payment...' : 'Upgrade to Pro'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
