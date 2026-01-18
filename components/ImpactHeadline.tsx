import React, { useState, useEffect } from 'react';
import { GitBranch, Activity } from 'lucide-react';

const ImpactHeadline: React.FC = () => {
  const [commits, setCommits] = useState(1024);

  useEffect(() => {
    // Simulate git activity
    const interval = setInterval(() => {
      setCommits(prev => prev + Math.floor(Math.random() * 3));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto relative group">
        {/* Ambient Glow */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-gas/0 via-gas/10 to-gas/0 rounded-lg blur opacity-50 group-hover:opacity-75 transition duration-1000"></div>
        
        <div className="relative flex items-center justify-between gap-4 bg-zinc-950/90 backdrop-blur-md border border-gas/20 px-4 py-2 sm:px-6 sm:py-3 rounded-lg shadow-[0_0_15px_rgba(0,0,0,0.5)] overflow-hidden">
            
            {/* STATIC LEFT: Label */}
            <div className="flex-shrink-0 flex items-center gap-4 z-20 bg-zinc-950 pr-4 border-r border-zinc-800/50 relative">
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-zinc-950 to-transparent translate-x-full pointer-events-none"></div>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-green-500 tracking-[0.2em] uppercase whitespace-nowrap hidden sm:inline">System Active</span>
                    <span className="text-[10px] font-bold text-green-500 tracking-[0.2em] uppercase whitespace-nowrap sm:hidden">ON</span>
                </div>
            </div>

            {/* SCROLLING MIDDLE: Data Ticker */}
            <div className="flex-grow overflow-hidden relative h-6">
                 <div className="animate-ticker absolute top-0 left-0 h-full flex items-center whitespace-nowrap gap-16">
                      {/* Repeat content to ensure continuous flow appearance */}
                      {[1, 2, 3, 4].map((i) => (
                        <React.Fragment key={i}>
                            <div className="flex items-center gap-2">
                                <GitBranch size={14} className="text-gas" />
                                <span className="text-gas font-mono font-bold text-sm leading-none">{commits}</span>
                                <span className="uppercase tracking-wider text-[10px] text-zinc-500 font-semibold">Commits Synced</span>
                            </div>
                            <span className="text-[10px] text-zinc-600 font-mono uppercase tracking-tight">Active Agents: 12 | Memory Usage: 42%</span>
                        </React.Fragment>
                      ))}
                 </div>
            </div>

            {/* STATIC RIGHT: Status */}
            <div className="flex-shrink-0 z-20 bg-zinc-950 pl-4 border-l border-zinc-800/50 relative flex items-center gap-4">
                 <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-zinc-950 to-transparent -translate-x-full pointer-events-none"></div>
                 
                 <div className="flex items-center gap-2 text-zinc-400">
                    <Activity size={12} />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Git-Backed</span>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default ImpactHeadline;