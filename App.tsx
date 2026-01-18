import React, { useState, useEffect } from 'react';
import InputBar from './components/InputBar';
import Canvas from './components/Canvas';
import ParticleBackground from './components/ParticleBackground';
import HistoryPanel from './components/HistoryPanel';
import StatusTerminal from './components/StatusTerminal';
import ModeGuide from './components/ModeGuide';
import ImpactHeadline from './components/ImpactHeadline';
import AboutModal from './components/AboutModal';
import NavTree from './components/NavTree';
import ThemeSelector from './components/ThemeSelector';
import { generateExperiment } from './services/gemini';
import { audio } from './services/audio';
import { ExperimentState, ExperimentType, ChatMessage, AgentMood, Theme } from './types';
import { PanelRight, Globe, Info } from 'lucide-react';

// Theme Configuration
const THEME_CONFIG: Record<Theme, { rgb: string; hex: string }> = {
    YELLOW: { rgb: '250 204 21', hex: '#facc15' },
    AMBER:  { rgb: '251 191 36', hex: '#fbbf24' },
    CYAN:   { rgb: '34 211 238', hex: '#22d3ee' },
    GREEN:  { rgb: '52 211 153', hex: '#34d399' },
    WHITE:  { rgb: '255 255 255', hex: '#ffffff' },
};

const App: React.FC = () => {
  const [currentExperiment, setCurrentExperiment] = useState<ExperimentState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [theme, setTheme] = useState<Theme>('YELLOW');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // History State
  const [history, setHistory] = useState<ExperimentState[]>(() => {
    try {
      const saved = localStorage.getItem('experiment_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [aboutSection, setAboutSection] = useState('ABOUT');

  // Persist History
  useEffect(() => {
    localStorage.setItem('experiment_history', JSON.stringify(history));
  }, [history]);

  // Apply Theme CSS Variables
  useEffect(() => {
    const config = THEME_CONFIG[theme];
    document.documentElement.style.setProperty('--gas-rgb', config.rgb);
  }, [theme]);

  const handleExperimentSubmit = async (prompt: string, type: ExperimentType, imageBase64?: string, mood?: AgentMood) => {
    setLoading(true);
    setError(null);
    audio.playDeploy(); // Sound effect: Start Generation

    try {
      // Check if we are continuing an existing chat session
      const isContinuingChat = type === ExperimentType.TEXT && currentExperiment?.type === ExperimentType.TEXT;
      
      // If continuing chat, use existing messages, otherwise start empty
      const previousMessages: ChatMessage[] = isContinuingChat && currentExperiment?.messages 
        ? currentExperiment.messages 
        : [];

      // Optimistically update UI for chat if continuing
      if (isContinuingChat && currentExperiment) {
        const optimisticMessages = [...previousMessages, { role: 'user' as const, text: prompt }];
        setCurrentExperiment({
            ...currentExperiment,
            messages: optimisticMessages
        });
      }

      const result = await generateExperiment(prompt, type, imageBase64, previousMessages, mood);

      if (isContinuingChat && currentExperiment) {
        // Update existing experiment
        const newMessages: ChatMessage[] = [
            ...previousMessages,
            { role: 'user', text: prompt },
            { role: 'model', text: result }
        ];

        const updatedExperiment: ExperimentState = {
            ...currentExperiment,
            content: result, // Store latest response as content
            messages: newMessages,
            timestamp: Date.now(),
            mood: mood // Update mood context
        };

        setCurrentExperiment(updatedExperiment);
        
        // Update history by replacing the old version of this experiment
        setHistory(prev => prev.map(ex => ex.id === updatedExperiment.id ? updatedExperiment : ex));

      } else {
        // Create new experiment
        const newMessages: ChatMessage[] = type === ExperimentType.TEXT ? [
            { role: 'user', text: prompt },
            { role: 'model', text: result }
        ] : [];

        const newExperiment: ExperimentState = {
          id: crypto.randomUUID(),
          type,
          content: result,
          messages: type === ExperimentType.TEXT ? newMessages : undefined,
          prompt: imageBase64 ? `(Modified Image) ${prompt}` : prompt,
          timestamp: Date.now(),
          mood: mood
        };
        
        setCurrentExperiment(newExperiment);
        setHistory(prev => [...prev, newExperiment]);
        audio.playSuccess(); // Sound effect: Generation Complete
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong with the experiment.");
      // Revert optimistic update if needed, but for now simple error display is enough
    } finally {
      setLoading(false);
    }
  };

  const handleReRunExperiment = () => {
    if (!currentExperiment || loading) return;

    let promptToRun = currentExperiment.prompt;

    // For text chat, try to extract the last user message to provide context relevance
    if (currentExperiment.type === ExperimentType.TEXT && currentExperiment.messages) {
        const reversedMessages = [...currentExperiment.messages].reverse();
        const lastUserMsg = reversedMessages.find(m => m.role === 'user');
        if (lastUserMsg) {
            promptToRun = lastUserMsg.text;
        }
    }

    // Call submit with existing parameters
    // Note: We don't have the original input image base64 if it wasn't the generated content itself, 
    // so we pass undefined for imageBase64 unless we want to use the current content as input (which might be circular for images)
    handleExperimentSubmit(
        promptToRun,
        currentExperiment.type,
        undefined, 
        currentExperiment.mood
    );
  };

  const handleUpdateExperiment = (updatedExperiment: ExperimentState) => {
    setCurrentExperiment(updatedExperiment);
    setHistory(prev => prev.map(ex => ex.id === updatedExperiment.id ? updatedExperiment : ex));
  };

  const handleSelectHistory = (experiment: ExperimentState) => {
    setCurrentExperiment(experiment);
    audio.playSwitch(); // Sound effect: Switch context
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your experiment history?")) {
        audio.playClear(); // Sound effect: Trash
        setHistory([]);
    }
  };

  const handleReset = () => {
    audio.playClear(); // Sound effect: Reset
    setCurrentExperiment(null);
    setError(null);
  };

  const toggleHistory = () => {
    audio.playClick();
    setIsHistoryOpen(!isHistoryOpen);
  };

  const toggleFullScreen = () => {
    audio.playClick();
    setIsFullScreen(!isFullScreen);
  };

  const handleOpenAbout = (section: string = 'ABOUT') => {
    audio.playClick();
    setAboutSection(section);
    setIsAboutOpen(true);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 selection:bg-gas/30 selection:text-gas flex flex-col relative overflow-hidden">
      
      {/* Minimal Header */}
      {!isFullScreen && (
        <header className="p-4 md:p-6 flex flex-col xl:flex-row items-center justify-between select-none relative z-30 gap-4 xl:gap-0">
            {/* Logo Section */}
            <div className="flex items-center gap-3 w-full xl:w-auto justify-between xl:justify-start">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 border border-gas text-gas rounded flex items-center justify-center shadow-[0_0_10px_rgba(var(--gas-rgb),0.2)]">
                       <Globe size={18} className="animate-slow-spin" />
                    </div>
                    <div>
                        <h1 className="text-sm font-bold tracking-tight text-zinc-100">GLM</h1>
                        <p className="text-[10px] text-gas/80 uppercase tracking-widest font-semibold">Gas Town</p>
                    </div>
                </div>

                {/* Mobile Right Controls - Hidden on Tablet+ (md:hidden) */}
                <div className="flex items-center gap-2 md:hidden">
                    <button 
                        onClick={() => handleOpenAbout('ABOUT')}
                        className="p-2 text-zinc-500 hover:text-gas transition-colors rounded-full hover:bg-gas/10"
                    >
                        <Info size={20} />
                    </button>
                    <button 
                        onClick={toggleHistory}
                        className="p-2 text-gas hover:text-white transition-colors rounded-full hover:bg-gas/10"
                    >
                        <PanelRight size={20} />
                    </button>
                </div>
            </div>

            {/* Center Headline Section */}
            <div className="w-full xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:max-w-3xl z-20">
                <ImpactHeadline />
            </div>

            {/* Desktop/Tablet Right Controls - Visible on Tablet+ (md:flex) */}
            <div className="hidden md:flex items-center gap-6">
                
                <ThemeSelector currentTheme={theme} onSelect={setTheme} />

                {/* Replaces simple About Button with NavTree */}
                <NavTree onSelect={handleOpenAbout} onOpenChange={setIsMenuOpen} />

                <button 
                    onClick={toggleHistory}
                    className="p-2 text-gas hover:text-white transition-colors rounded-full hover:bg-gas/10"
                    title="View Experiment History"
                >
                    <PanelRight size={20} />
                </button>
            </div>
        </header>
      )}

      {/* Decorative Left Terminal */}
      {!isFullScreen && (
        <div className="hidden xl:block fixed left-8 top-32 w-72 h-[450px] z-0 pointer-events-auto opacity-80">
            <StatusTerminal />
        </div>
      )}

      {/* Decorative Right Mode Guide */}
      {!isFullScreen && (
        <div 
          className={`hidden xl:block fixed right-8 w-72 z-0 pointer-events-auto opacity-80 transition-all duration-500 ease-in-out ${isMenuOpen ? 'translate-y-48' : 'translate-y-0'}`}
          style={{ top: '8rem' }}
        >
            <ModeGuide />
        </div>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col w-full px-4 relative z-10 ${isFullScreen ? 'p-0' : ''}`}>
        {error && !isFullScreen && (
            <div className="w-full max-w-2xl mx-auto mt-4 p-4 border border-red-500/30 bg-red-900/10 text-red-400 text-sm rounded">
                <span className="font-bold">Error:</span> {error}
            </div>
        )}
        
        <Canvas 
            experiment={currentExperiment} 
            isLoading={loading} 
            isFullScreen={isFullScreen}
            onToggleFullScreen={toggleFullScreen}
            onUpdateExperiment={handleUpdateExperiment}
            onReRun={handleReRunExperiment}
        />
      </main>

      {/* Input Interaction - Hidden when Full Screen */}
      {!isFullScreen && (
        <InputBar 
            onSubmit={handleExperimentSubmit} 
            isLoading={loading} 
            onReset={handleReset}
            activeType={currentExperiment?.type}
        />
      )}

      {/* History Panel */}
      <HistoryPanel 
        isOpen={isHistoryOpen}
        onToggle={toggleHistory}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelect={handleSelectHistory}
        onClear={handleClearHistory}
      />

      {/* About Modal */}
      <AboutModal 
        isOpen={isAboutOpen}
        initialSection={aboutSection}
        onClose={() => setIsAboutOpen(false)}
      />

      {/* Particles Layer */}
      <ParticleBackground color={THEME_CONFIG[theme].hex} />

      {/* Decorative Grid Background */}
      <div className="fixed inset-0 z-[-1] pointer-events-none opacity-[0.04]" 
           style={{ 
               backgroundImage: 'linear-gradient(rgb(var(--gas-rgb)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--gas-rgb)) 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
           }} 
      />
    </div>
  );
};

export default App;