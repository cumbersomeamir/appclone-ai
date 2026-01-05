
import React, { useState } from 'react';
import { analyzeApp } from './services/geminiService';
import { AppBlueprint } from './types';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [blueprint, setBlueprint] = useState<AppBlueprint | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeApp(url);
      setBlueprint(result);
    } catch (err: any) {
      console.error(err);
      setError('Failed to analyze the application. Please ensure the link is valid and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setBlueprint(null);
    setUrl('');
    setError(null);
  };

  if (blueprint) {
    return <Dashboard blueprint={blueprint} onBack={handleReset} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#0f172a]">
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in duration-700">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            AI-Powered App Architect
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            Clone Any App <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
              In Seconds
            </span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Paste an App Store link. Our AI reverse-engineers the features, 
            tech stack, UI patterns, and generates the starter code for you.
          </p>
        </div>

        <form onSubmit={handleAnalyze} className="relative max-w-2xl mx-auto">
          <input
            type="url"
            required
            placeholder="https://apps.apple.com/us/app/..."
            className="w-full px-6 py-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all placeholder:text-slate-500"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !url}
            className="absolute right-2 top-2 bottom-2 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-cyan-500/20 disabled:opacity-50 transition-all flex items-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              'Blueprint Now'
            )}
          </button>
        </form>

        {loading && (
          <div className="space-y-3 animate-pulse">
            <div className="flex justify-center gap-2">
              <span className="text-cyan-400">Scanning metadata...</span>
              <span className="text-slate-600">|</span>
              <span className="text-cyan-400">Extracting UI patterns...</span>
              <span className="text-slate-600">|</span>
              <span className="text-cyan-400">Mapping feature logic...</span>
            </div>
            <div className="h-1 w-full max-w-md mx-auto bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-500 animate-[progress_2s_ease-in-out_infinite]" style={{ width: '30%' }}></div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          <FeatureCard 
            title="Tech Specs" 
            desc="Complete stack analysis from Frontend to Database suggestions." 
            icon="🛠️"
          />
          <FeatureCard 
            title="UI Blueprint" 
            desc="Visual system breakdown: colors, typography, and core components." 
            icon="🎨"
          />
          <FeatureCard 
            title="Code Export" 
            desc="Ready-to-use React boilerplate reflecting the original app layout." 
            icon="💻"
          />
        </div>
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{ title: string; desc: string; icon: string }> = ({ title, desc, icon }) => (
  <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-800 hover:border-slate-700 transition-all text-left">
    <div className="text-3xl mb-4">{icon}</div>
    <h3 className="text-white font-semibold mb-2">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default App;
