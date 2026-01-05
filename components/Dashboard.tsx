
import React, { useState } from 'react';
import { AppBlueprint, Feature, Screen } from '../types';
import { 
  BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

interface DashboardProps {
  blueprint: AppBlueprint;
  onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ blueprint, onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'storyboard' | 'features' | 'tech' | 'code'>('overview');

  const complexityData = [
    { name: 'Simple', count: blueprint.features.filter(f => f.complexity === 'Simple').length },
    { name: 'Complex', count: blueprint.features.filter(f => f.complexity === 'Complex').length },
  ];

  const priorityColors = {
    High: '#f43f5e',
    Medium: '#f59e0b',
    Low: '#10b981'
  };

  const isUrl = (str: string) => {
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-300 pb-20">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h2 className="text-white font-bold text-lg">{blueprint.name}</h2>
            <p className="text-xs text-cyan-400 font-mono tracking-widest uppercase">{blueprint.category}</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2">
          {['overview', 'storyboard', 'features', 'tech', 'code'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab 
                  ? 'bg-cyan-500/10 text-cyan-400' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
           <span className="hidden sm:inline-flex items-center px-2 py-1 rounded bg-slate-800 text-[10px] font-mono border border-slate-700">
             {blueprint.screens.length} Screens
           </span>
           <button 
            onClick={() => window.print()}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-sm font-semibold transition-colors"
          >
            Export
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800">
                  <span className="text-cyan-400 font-mono text-sm uppercase mb-4 block">Application Summary</span>
                  <h1 className="text-3xl font-bold text-white mb-4">{blueprint.tagline}</h1>
                  <p className="text-slate-400 text-lg leading-relaxed">
                    {blueprint.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <span className="p-1 rounded bg-violet-500/20 text-violet-400">🎨</span>
                      Design Language
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Primary Color</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono">{blueprint.uiDesign.primaryColor}</span>
                          <div className="w-4 h-4 rounded shadow-sm" style={{ backgroundColor: blueprint.uiDesign.primaryColor }}></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Typography</span>
                        <span className="text-xs font-mono text-cyan-400">{blueprint.uiDesign.fontStyle}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <span className="p-1 rounded bg-blue-500/20 text-blue-400">🔄</span>
                      Primary Flow
                    </h3>
                    <ul className="space-y-3">
                      {blueprint.userFlow.slice(0, 4).map((step, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm">
                          <span className="text-cyan-500 font-bold">{idx + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                  <h3 className="text-white font-semibold mb-6 text-sm">Complexity index</h3>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={complexityData}>
                        <XAxis dataKey="name" stroke="#64748b" fontSize={10} hide />
                        <Tooltip 
                           contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }}
                           cursor={{fill: 'rgba(255,255,255,0.05)'}}
                        />
                        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                          {complexityData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#22d3ee' : '#8b5cf6'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                  <h3 className="text-white font-semibold mb-4 text-sm">Sources Found</h3>
                  <div className="space-y-2">
                    {blueprint.searchSources.slice(0, 4).map((source, idx) => (
                      <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="block text-[11px] text-slate-500 hover:text-cyan-400 transition-colors truncate"
                      >
                        • {source.title}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'storyboard' && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Full Screen Storyboard</h2>
                <p className="text-slate-500 text-sm mt-1">Deep analysis of the visual assets and screen hierarchy.</p>
              </div>
              <div className="flex gap-2">
                 <div className="flex -space-x-2">
                   {blueprint.screens.slice(0, 5).map((_, i) => (
                     <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                       {i+1}
                     </div>
                   ))}
                 </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blueprint.screens.map((screen, idx) => (
                <div key={idx} className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden flex flex-col group hover:border-slate-600 transition-all duration-300 shadow-xl">
                  <div className="aspect-[9/16] bg-slate-800 relative flex items-center justify-center overflow-hidden border-b border-slate-800">
                    {isUrl(screen.visualReference) ? (
                      <img 
                        src={screen.visualReference} 
                        alt={screen.name} 
                        className="object-contain w-full h-full p-2 group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          const parent = (e.target as HTMLImageElement).parentElement;
                          if (parent) {
                            const fallback = document.createElement('div');
                            fallback.className = 'flex flex-col items-center justify-center p-8 text-center';
                            fallback.innerHTML = `<div class="text-4xl mb-4">🖼️</div><p class="text-xs text-slate-500 uppercase font-bold tracking-widest">Image Loading Restricted</p><p class="text-[10px] text-slate-600 mt-2">The source image could not be embedded directly.</p>`;
                            parent.appendChild(fallback);
                          }
                        }}
                      />
                    ) : (
                      <div className="text-center p-12 bg-gradient-to-br from-slate-800 to-slate-900 w-full h-full flex flex-col items-center justify-center">
                        <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center text-4xl mb-6 shadow-inner border border-white/10">📱</div>
                        <p className="text-slate-300 font-bold text-sm mb-2 uppercase tracking-tighter">AI Layout Reconstruction</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest leading-relaxed px-4">
                          {screen.layoutType}
                        </p>
                      </div>
                    )}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full bg-cyan-500/90 text-white text-[10px] font-bold uppercase shadow-lg backdrop-blur-sm">
                        Screen {idx + 1}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 space-y-4 flex-grow">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{screen.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed min-h-[3rem]">
                      {screen.description}
                    </p>
                    <div className="pt-4 space-y-3">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter border-b border-slate-800 pb-2">Core Components</p>
                      <div className="flex flex-wrap gap-1.5">
                        {screen.keyComponents.map((comp, cIdx) => (
                          <span key={cIdx} className="text-[10px] px-2 py-0.5 bg-slate-800/50 rounded-md border border-slate-700 text-slate-400">
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4">
            {blueprint.features.map((feature, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col h-full group hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <span 
                    className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                    style={{ 
                      backgroundColor: `${priorityColors[feature.priority as keyof typeof priorityColors]}20`,
                      color: priorityColors[feature.priority as keyof typeof priorityColors]
                    }}
                  >
                    {feature.priority}
                  </span>
                  <span className="text-[10px] text-slate-600 font-mono">{feature.complexity}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{feature.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tech' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-8">
                <div>
                  <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                    <span className="text-blue-500">⚛️</span> Frontend Ecosystem
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {blueprint.techStack.frontend.map((item, idx) => (
                      <span key={idx} className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                    <span className="text-green-500">⚙️</span> Backend Logic
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {blueprint.techStack.backend.map((item, idx) => (
                      <span key={idx} className="px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Auth Strategy</p>
                        <p className="text-white font-medium text-sm">{blueprint.techStack.auth}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Cloud Hosting</p>
                        <p className="text-white font-medium text-sm">{blueprint.techStack.hosting}</p>
                    </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white font-bold text-xl flex items-center gap-2">
                        <span className="text-orange-500">🗄️</span> Data Architecture
                    </h3>
                    <button 
                        onClick={() => navigator.clipboard.writeText(blueprint.suggestedSchema)}
                        className="text-[10px] text-cyan-400 hover:text-white"
                    >
                        COPY SCHEMA
                    </button>
                </div>
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-cyan-400 overflow-x-auto whitespace-pre flex-grow shadow-inner">
                  {blueprint.suggestedSchema}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="rounded-3xl bg-[#011627] border border-slate-800 overflow-hidden shadow-2xl">
              <div className="bg-[#0b1120] px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/30"></div>
                </div>
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">dashboard_prototype.tsx</span>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(blueprint.initialCode);
                    alert('Blueprint code copied!');
                  }}
                  className="px-3 py-1 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-bold hover:bg-cyan-500 hover:text-white transition-all"
                >
                  COPY SOURCE
                </button>
              </div>
              <div className="p-8 overflow-x-auto">
                <pre className="text-xs font-mono text-slate-300 leading-relaxed selection:bg-cyan-500/30">
                  <code>{blueprint.initialCode}</code>
                </pre>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
