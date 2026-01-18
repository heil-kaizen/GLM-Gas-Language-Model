import React, { useEffect, useState, useRef } from 'react';

const MESSAGES = [
  "INITIALIZING GAS TOWN WORKSPACE...",
  "CONNECTING TO CLAUDE SWARM...",
  "CHECKING GIT REFS...",
  "LOADING HOOKS FROM .GIT/HOOKS",
  "PERSISTING AGENT CONTEXT...",
  "SYNCING CLAUDE-3-OPUS...",
  "CONTAINER STATUS: HEALTHY",
  "RESOLVING MERGE CONFLICTS...",
  "WATCHING FILESYSTEM EVENTS...",
  "AGENT #412 RESTARTED",
  "RESTORING SESSION STATE...",
  "OPTIMIZING CONTEXT WINDOW...",
  "DEPLOYING NEW BUILD...",
  "RUNNING INTEGRATION TESTS...",
  "CHECKING DEPENDENCY GRAPH...",
  "ALLOCATING GPU RESOURCES...",
  "VERIFYING SSH KEYS...",
  "DETECTING CODE SMELLS...",
  "REFACTORING MODULES...",
  "GIT PUSH DETECTED...",
  "UPDATING WORKSPACE INDEX...",
  "GARBAGE COLLECTING MEMORY...",
  "AGENT #88 IS IDLE",
  "COMPILING ASSETS...",
  "VALIDATING TYPESCRIPT...",
  "HOT RELOAD ACTIVE",
  "CONNECTING TO REMOTE DB...",
  "ENCRYPTING TRAFFIC..."
];

const StatusTerminal: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial logs
    setLogs(MESSAGES.slice(0, 5).map(m => `[BOOT] ${m}`));

    const interval = setInterval(() => {
      const randomMsg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
      const now = new Date();
      const timestamp = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
      const newLog = `[${timestamp}] ${randomMsg}`;
      
      setLogs(prev => {
        const updated = [...prev, newLog];
        if (updated.length > 20) return updated.slice(updated.length - 20);
        return updated;
      });
    }, 1500 + Math.random() * 1000);

    return () => clearInterval(interval);
  }, []);

  // Auto scroll
  useEffect(() => {
    if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="group h-full w-full flex flex-col font-mono text-xs text-gas/70 p-4 border border-gas/20 bg-zinc-950/50 backdrop-blur-sm rounded-lg overflow-hidden relative shadow-[0_0_15px_rgba(var(--gas-rgb),0.05)] transition-all duration-500 hover:border-gas/50 hover:shadow-[0_0_25px_rgba(var(--gas-rgb),0.15)] hover:bg-zinc-900/80">
      {/* Scanline effect overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none z-20 opacity-20 group-hover:opacity-10 transition-opacity duration-500"></div>
      
      <div className="mb-3 text-gas font-bold tracking-widest border-b border-gas/20 pb-2 flex justify-between items-center z-10 group-hover:border-gas/40 transition-colors">
         <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-gas rounded-sm group-hover:animate-pulse"></span>
            <span className="text-sm">GAS_TOWN_KERNEL</span>
         </span>
         <span className="animate-pulse text-xs">● SYNCED</span>
      </div>

      <div ref={containerRef} className="flex-1 overflow-y-auto space-y-2 scrollbar-hide z-10 relative">
        {logs.map((log, i) => (
            <div key={i} className="whitespace-nowrap overflow-hidden text-ellipsis hover:text-white transition-colors">
                <span className="text-gas/50 mr-2">{'>'}</span>
                {log}
            </div>
        ))}
        {/* Cursor */}
        <div className="animate-pulse text-gas mt-1 text-sm">_</div>
      </div>
    </div>
  );
};

export default StatusTerminal;