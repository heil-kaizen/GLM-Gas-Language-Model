import React, { useState, useEffect } from 'react';
import { X, Github, Globe, FileText, Target, Info, Terminal, Database, Layers, GitMerge } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSection?: string;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, initialSection = 'ABOUT' }) => {
  const [activeSection, setActiveSection] = useState(initialSection);

  useEffect(() => {
    if (isOpen) {
        setActiveSection(initialSection);
    }
  }, [isOpen, initialSection]);

  if (!isOpen) return null;

  const renderContent = () => {
    switch (activeSection) {
        case 'DOCS':
            return (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div>
                        <h3 className="text-2xl font-bold text-gas mb-4 font-mono">System Documentation</h3>
                        <p className="text-sm text-zinc-300 leading-relaxed mb-6 border-l-2 border-gas/50 pl-4">
                            <strong>Gas Language Model (GLM)</strong> acts as the central kernel for the Gas Town workspace. It is designed to orchestrate ephemeral agent processes, providing them with a persistent state layer via git-backed hooks.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h4 className="font-bold text-zinc-100 text-sm uppercase tracking-widest border-b border-zinc-800 pb-2">Operational Modes</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:border-gas/30 transition-colors">
                                <h5 className="flex items-center gap-2 font-bold text-zinc-100 mb-2 text-sm uppercase tracking-wider">
                                    <Terminal size={14} className="text-gas" /> Command Console (Chat)
                                </h5>
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    Direct interface with the Workspace Manager. You can adjust the <strong>Agent Mood</strong> to simulate different development environments:
                                </p>
                                <ul className="mt-3 space-y-2">
                                    <li className="text-xs text-zinc-500"><strong className="text-zinc-300">STOIC:</strong> Efficient, emotionless, pure productivity.</li>
                                    <li className="text-xs text-zinc-500"><strong className="text-zinc-300">ANGER:</strong> Simulates high-pressure "crunch time". Strict on code quality.</li>
                                    <li className="text-xs text-zinc-500"><strong className="text-zinc-300">HAPPY:</strong> Optimistic sprint planning. High morale simulation.</li>
                                    <li className="text-xs text-zinc-500"><strong className="text-zinc-300">DEPRESSED:</strong> Simulates burnout and tech-debt overload.</li>
                                </ul>
                            </div>
                            
                            <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:border-gas/30 transition-colors">
                                <h5 className="flex items-center gap-2 font-bold text-zinc-100 mb-2 text-sm uppercase tracking-wider">
                                    <Layers size={14} className="text-blue-400" /> UI Fabrication
                                </h5>
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    The <strong>UI Mode</strong> generates ephemeral frontend components. In Gas Town, these are treated as "Blueprints". They are rendered instantly but must be committed (saved to history) to persist.
                                </p>
                            </div>

                             <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:border-gas/30 transition-colors">
                                <h5 className="flex items-center gap-2 font-bold text-zinc-100 mb-2 text-sm uppercase tracking-wider">
                                    <Database size={14} className="text-purple-400" /> Asset Generation
                                </h5>
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    <strong>Image Mode</strong> utilizes diffusion models to generate visual assets for the workspace. Useful for mocking up hero sections or creating conceptual art for the project manifesto.
                                </p>
                            </div>
                            
                            <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:border-gas/30 transition-colors">
                                <h5 className="flex items-center gap-2 font-bold text-zinc-100 mb-2 text-sm uppercase tracking-wider">
                                    <GitMerge size={14} className="text-green-400" /> State Persistence
                                </h5>
                                <p className="text-sm text-zinc-400 leading-relaxed">
                                    The <strong>History Panel</strong> (right sidebar) visualizes the git log. Every interaction is hashed and stored. You can "checkout" previous states by selecting them, effectively reverting the workspace to that point in time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            );
        case 'GOAL':
            return (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div>
                        <h3 className="text-2xl font-bold text-gas mb-4 font-mono">Strategic Objectives</h3>
                        <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                             As AI agents shift from "chatbots" to "autonomous employees," the role of the human engineer changes. We are no longer typists; we are <strong>Shift Supervisors</strong> in a digital refinery.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <section>
                            <h4 className="text-zinc-100 font-bold text-sm mb-3 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-gas rounded-full"></span>
                                The Context Problem
                            </h4>
                            <p className="text-sm text-zinc-400 leading-relaxed pl-3.5 border-l border-zinc-800">
                                Current LLM agents suffer from catastrophic forgetting. When a `claude-code` session ends, the "thought process" evaporates. Gas Town aims to externalize this context into a structured, queryable format (Git Hooks), allowing a new agent to pick up exactly where the previous one died, without re-reading the entire codebase.
                            </p>
                        </section>

                        <section>
                            <h4 className="text-zinc-100 font-bold text-sm mb-3 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-gas rounded-full"></span>
                                Industrialized Software Production
                            </h4>
                            <p className="text-sm text-zinc-400 leading-relaxed pl-3.5 border-l border-zinc-800">
                                Software development is moving from "artisanal craft" to "industrial manufacturing". Gas Town provides the factory floor. It manages the noise, the resource allocation (tokens), and the quality assurance (mood-based reviews) required to run a swarm of coding agents at scale.
                            </p>
                        </section>

                         <section>
                            <h4 className="text-zinc-100 font-bold text-sm mb-3 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-gas rounded-full"></span>
                                The "Manager" Interface
                            </h4>
                            <p className="text-sm text-zinc-400 leading-relaxed pl-3.5 border-l border-zinc-800">
                                We believe the future interface for coding is not an IDE, but a <strong>Management Console</strong>. You don't write the loop; you tell the agent to optimize the loop, and then you approve the PR. Gas Town is the prototype for this new relationship between human intent and machine execution.
                            </p>
                        </section>
                    </div>
                </div>
            );
        case 'ABOUT':
        default:
            return (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div>
                        <h3 className="text-2xl font-bold text-gas mb-4 font-mono">About Gas Town</h3>
                        <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                            <strong>Gas Town</strong> is a conceptual workspace manager built for the era of agentic AI. It reimagines the developer environment not as a text editor, but as a command center for coordinating synthetic intelligence.
                        </p>
                    </div>

                    <div className="bg-gas/5 border border-gas/20 p-6 rounded-xl space-y-4">
                        <h4 className="text-gas font-bold text-sm uppercase tracking-widest">The Narrative</h4>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                            In the not-so-distant future, code is not written by hand—it is extracted. Massive compute clusters burn "Gas" (tokens) to refine raw logic into executable applications.
                        </p>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                            You are the overseer of <strong>Sector 7G</strong> (Gas Town). Your workforce consists of ephemeral Claude Code agents. They are brilliant but unstable. They hallucinate, they crash, and they forget.
                        </p>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                            Your tool is the <strong>GLM (Gas Language Model)</strong>. It is the bridge between your intent and their execution. It holds the memory. It enforces the standards. And sometimes, depending on the server load, it gets a little moody.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                        <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                            <h5 className="text-zinc-100 font-bold text-sm mb-2">Technical Stack</h5>
                            <ul className="text-xs text-zinc-500 space-y-1 font-mono">
                                <li>• Google Gemini 2.5/3.0 Models</li>
                                <li>• React 19 / TypeScript</li>
                                <li>• Tailwind CSS Engine</li>
                                <li>• LocalStorage Persistence Layer</li>
                            </ul>
                        </div>
                         <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                            <h5 className="text-zinc-100 font-bold text-sm mb-2">Version Info</h5>
                            <ul className="text-xs text-zinc-500 space-y-1 font-mono">
                                <li>• Kernel: GLM-Core v1.0.4</li>
                                <li>• UI Protocol: Neon-Industrial</li>
                                <li>• Agent Sync: Active</li>
                                <li>• Status: Experimental</li>
                            </ul>
                        </div>
                    </div>

                     <div className="bg-zinc-950 border-l-4 border-gas p-4 rounded-r-lg mt-4">
                        <p className="text-sm text-zinc-400 italic">
                           "The machine does not know it is coding. It only knows it is completing the pattern. It is your job to ensure the pattern makes sense."
                        </p>
                    </div>
                </div>
            );
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-5xl bg-zinc-950 border border-gas/20 rounded-xl shadow-[0_0_100px_rgba(var(--gas-rgb),0.1)] overflow-hidden flex flex-col md:flex-row h-[85vh] md:h-[700px]">
        
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 bg-zinc-900/50 border-b md:border-b-0 md:border-r border-zinc-800/50 flex flex-col">
            <div className="p-8 border-b border-zinc-800/50 flex items-center gap-4">
                 <div className="w-10 h-10 border border-gas text-gas rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(var(--gas-rgb),0.2)] bg-gas/10">
                    <Globe size={20} className="animate-slow-spin" />
                </div>
                <div>
                    <h2 className="text-base font-bold text-zinc-100 tracking-tight">GLM</h2>
                    <p className="text-[10px] text-gas uppercase tracking-widest font-semibold">Gas Town</p>
                </div>
            </div>
            
            <nav className="flex-1 p-6 space-y-3 overflow-y-auto">
                {[
                    { id: 'DOCS', label: 'Documentation', icon: FileText },
                    { id: 'ABOUT', label: 'About', icon: Info },
                    { id: 'GOAL', label: 'Goal', icon: Target },
                ].map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all border ${
                            activeSection === item.id 
                            ? 'bg-gas text-black border-gas shadow-[0_0_15px_rgba(var(--gas-rgb),0.4)]' 
                            : 'text-zinc-500 border-transparent hover:text-zinc-200 hover:bg-zinc-800 hover:border-zinc-700'
                        }`}
                    >
                        <item.icon size={16} />
                        {item.label}
                    </button>
                ))}
            </nav>

        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col relative bg-zinc-950 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-900/40 via-zinc-950 to-zinc-950">
             <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 text-zinc-500 hover:text-gas transition-colors rounded-full hover:bg-zinc-800 z-10"
            >
                <X size={24} />
            </button>

            <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
                {renderContent()}
            </div>
        </div>

      </div>
    </div>
  );
};

export default AboutModal;