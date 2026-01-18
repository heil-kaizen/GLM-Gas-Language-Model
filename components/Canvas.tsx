import React, { useState, useEffect, useRef } from 'react';
import { ExperimentState, ExperimentType, ChatMessage } from '../types';
import { Maximize2, Minimize2, Code, Eye, Copy, Check, Terminal as TerminalIcon, Download, User, Globe, Crop as CropIcon, X, RotateCw } from 'lucide-react';
import ReactCrop, { type Crop, type PixelCrop } from 'react-image-crop';
import { audio } from '../services/audio';

interface CanvasProps {
  experiment: ExperimentState | null;
  isLoading?: boolean;
  isFullScreen: boolean;
  onToggleFullScreen: () => void;
  onUpdateExperiment?: (experiment: ExperimentState) => void;
  onReRun?: () => void;
}

const CopyButton: React.FC<{ text: string; className?: string }> = ({ text, className = "" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    audio.playSuccess();
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy} 
      className={`p-1.5 rounded-md hover:bg-zinc-700/50 text-zinc-400 hover:text-zinc-200 transition-colors ${className}`}
      title="Copy to clipboard"
    >
      {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
    </button>
  );
};

const ChatView: React.FC<{ messages: ChatMessage[], isLoading: boolean }> = ({ messages, isLoading }) => {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const renderMessageContent = (content: string) => {
        // Simple code block parsing
        const parts = content.split(/(```[\w-]*\n[\s\S]*?```)/g);
        return parts.map((part, i) => {
             const match = part.match(/^```([\w-]*)\n([\s\S]*?)```$/);
             if (match) {
                 const [, lang, code] = match;
                 return (
                     <div key={i} className="my-2 rounded-md bg-zinc-950 border border-zinc-800 overflow-hidden">
                         <div className="flex justify-between items-center px-3 py-1 bg-zinc-900 border-b border-zinc-800">
                             <span className="text-[10px] text-zinc-500 uppercase">{lang || 'CODE'}</span>
                             <CopyButton text={code} />
                         </div>
                         <pre className="p-4 text-sm font-mono text-gas/90 overflow-x-auto whitespace-pre-wrap">{code}</pre>
                     </div>
                 );
             }
             if (!part.trim()) return null;
             return <p key={i} className="whitespace-pre-wrap mb-2 last:mb-0 leading-relaxed">{part}</p>;
        });
    };

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto p-4 md:p-6 space-y-6 scroll-smooth">
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'model' && (
                        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-gas/20 flex items-center justify-center flex-shrink-0 mt-1">
                            <Globe size={16} className="text-gas animate-slow-spin" />
                        </div>
                    )}
                    
                    <div className={`relative max-w-[85%] md:max-w-[75%] rounded-2xl px-6 py-5 text-base md:text-lg ${
                        msg.role === 'user' 
                            ? 'bg-zinc-800/80 text-zinc-100 border border-zinc-700/50 rounded-tr-sm' 
                            : 'bg-zinc-900/50 text-zinc-300 border border-zinc-800 rounded-tl-sm'
                    }`}>
                        {renderMessageContent(msg.text)}
                    </div>

                    {msg.role === 'user' && (
                         <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0 mt-1">
                            <User size={16} className="text-zinc-400" />
                        </div>
                    )}
                </div>
            ))}
            
            {isLoading && (
                 <div className="flex gap-4 justify-start">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 border border-gas/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <Globe size={16} className="text-gas animate-slow-spin" />
                    </div>
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl rounded-tl-sm px-5 py-4 flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 bg-gas/50 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-1.5 h-1.5 bg-gas/50 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-1.5 h-1.5 bg-gas/50 rounded-full animate-bounce"></div>
                    </div>
                </div>
            )}
            <div ref={bottomRef} className="h-4" />
        </div>
    );
};

const TerminalBlock: React.FC<{ content: string }> = ({ content }) => {
  // Split content by code blocks (```language ... ```)
  const parts = content.split(/(```[\w-]*\n[\s\S]*?```)/g);

  return (
    <div className="w-full h-full bg-[#0c0c0e] font-mono text-sm overflow-auto flex flex-col">
       {/* Terminal Header */}
       <div className="flex items-center justify-between px-4 py-2 bg-[#18181b] border-b border-zinc-800 sticky top-0 z-10">
          <div className="flex gap-2">
             <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
             <div className="w-3 h-3 rounded-full bg-yellow-400/20 border border-yellow-400/50"></div>
             <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs">
            <TerminalIcon size={12} />
            <span>gemini-console</span>
          </div>
          <div className="w-8"></div> {/* Spacer for balance */}
       </div>

       {/* Terminal Body */}
       <div className="p-6 space-y-4">
        {parts.map((part, i) => {
            // Check if this part is a code block
            const match = part.match(/^```([\w-]*)\n([\s\S]*?)```$/);
            
            if (match) {
              const [, lang, code] = match;
              return (
                <div key={i} className="relative group rounded-lg border border-zinc-800 bg-zinc-900/50 overflow-hidden my-2">
                  <div className="flex items-center justify-between px-3 py-1.5 bg-zinc-900/80 border-b border-zinc-800/50">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500">{lang || 'CODE'}</span>
                    <CopyButton text={code} />
                  </div>
                  <div className="p-4 overflow-x-auto">
                    <pre className="text-gas/90 font-mono text-sm md:text-base leading-relaxed">{code}</pre>
                  </div>
                </div>
              );
            }
            
            // Regular text processing (preserving whitespace but handling basic newlines)
            if (!part.trim()) return null;
            
            return (
              <div key={i} className="whitespace-pre-wrap text-zinc-300 text-sm md:text-base leading-relaxed break-words">
                {part}
              </div>
            );
        })}
        {/* Blinking Cursor at the end */}
        <div className="inline-block w-2 h-4 bg-zinc-500 animate-pulse align-middle ml-1"></div>
       </div>
    </div>
  );
};

const Canvas: React.FC<CanvasProps> = ({ experiment, isLoading, isFullScreen, onToggleFullScreen, onUpdateExperiment, onReRun }) => {
  const [viewMode, setViewMode] = useState<'PREVIEW' | 'CODE'>('PREVIEW');
  const [isCropping, setIsCropping] = useState(false);
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const imgRef = useRef<HTMLImageElement>(null);
  
  // Reset cropping when experiment changes
  useEffect(() => {
    setIsCropping(false);
    setCrop(undefined);
    setCompletedCrop(undefined);
  }, [experiment?.id]);

  const handleDownload = () => {
    if (experiment && experiment.type === ExperimentType.IMAGE) {
      audio.playSuccess();
      const link = document.createElement('a');
      link.href = experiment.content;
      link.download = `generated-image-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const getCroppedImg = (image: HTMLImageElement, crop: PixelCrop) => {
    const canvas = document.createElement('canvas');
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    
    canvas.width = crop.width * scaleX;
    canvas.height = crop.height * scaleY;
    const ctx = canvas.getContext('2d');

    if (!ctx) return null;

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width * scaleX,
      crop.height * scaleY
    );

    return canvas.toDataURL('image/png');
  };

  const handleConfirmCrop = () => {
    if (completedCrop && imgRef.current && experiment && onUpdateExperiment) {
        // Prevent cropping if selection is tiny (accidental clicks)
        if (completedCrop.width < 5 || completedCrop.height < 5) return;

        const newImage = getCroppedImg(imgRef.current, completedCrop);
        if (newImage) {
            audio.playSuccess();
            onUpdateExperiment({
                ...experiment,
                content: newImage,
                prompt: `(Cropped) ${experiment.prompt}`
            });
            setIsCropping(false);
            setCrop(undefined);
            setCompletedCrop(undefined);
        }
    }
  };

  const handleCancelCrop = () => {
      audio.playClick();
      setIsCropping(false);
      setCrop(undefined);
      setCompletedCrop(undefined);
  };

  const handleToggleCrop = () => {
      audio.playClick();
      setIsCropping(!isCropping);
  }

  const handleToggleViewMode = () => {
      audio.playSwitch();
      setViewMode(viewMode === 'PREVIEW' ? 'CODE' : 'PREVIEW');
  }

  const handleReRunClick = () => {
      audio.playClick();
      onReRun?.();
  }

  const isUIOrWireframe = (experiment: ExperimentState) => 
    experiment.type === ExperimentType.UI || experiment.type === ExperimentType.WIREFRAME;

  // Loading State (Initial generation only, not chat continuation)
  if (isLoading && (!experiment || experiment.type !== ExperimentType.TEXT)) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 min-h-[60vh]">
        <div className="relative flex items-center justify-center">
            {/* Spinning Rings for Activity */}
            <div className="absolute w-52 h-52 border-t border-r border-gas/40 rounded-full animate-[spin_2s_linear_infinite]"></div>
            <div className="absolute w-64 h-64 border-b border-l border-gas/20 rounded-full animate-[spin_3s_linear_infinite_reverse]"></div>
            
            {/* Inner pulsing glow */}
            <div className="absolute w-40 h-40 bg-gas/10 rounded-full animate-pulse"></div>
            
            {/* Static Icon Container with Pulse */}
            <div className="relative z-10 w-40 h-40 border border-gas/40 bg-zinc-950/30 backdrop-blur-xl rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(var(--gas-rgb),0.2)]">
              <Globe className="text-gas drop-shadow-[0_0_25px_rgba(var(--gas-rgb),0.8)] animate-slow-spin" size={80} />
            </div>
        </div>
        <p className="mt-12 text-xs font-medium text-gas tracking-[0.2em] uppercase animate-pulse">Synthesizing...</p>
      </div>
    );
  }

  // Idle State (No Experiment)
  if (!experiment) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 min-h-[60vh]">
        <div className="relative flex items-center justify-center">
            {/* Ripple Waves - Water drop effect */}
            <div className="absolute w-40 h-40 bg-gas/10 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '0s' }}></div>
            <div className="absolute w-40 h-40 bg-gas/10 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>
            <div className="absolute w-40 h-40 bg-gas/10 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '2s' }}></div>
            
            {/* Static Icon Container */}
            <div className="relative z-10 w-40 h-40 border border-gas/20 bg-zinc-950/30 backdrop-blur-xl rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(var(--gas-rgb),0.15)]">
              <Globe className="text-gas drop-shadow-[0_0_20px_rgba(var(--gas-rgb),0.5)] animate-slow-spin" size={80} />
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`transition-all duration-500 ease-in-out ${isFullScreen ? 'fixed inset-0 z-40 bg-zinc-950' : 'w-full max-w-5xl mx-auto mt-8 mb-32'}`}>
      
      {/* Canvas Header - Now Opaque */}
      <div className={`flex items-center justify-between px-4 py-3 border-b border-gas/20 ${isFullScreen ? 'bg-zinc-900/50' : 'bg-zinc-950 border-t border-x rounded-t-lg'}`}>
        <div className="flex items-center gap-3">
            <span className={`text-[10px] font-mono font-semibold uppercase tracking-wider border px-2 py-0.5 rounded-sm ${
                experiment.type === ExperimentType.WIREFRAME 
                ? 'text-zinc-400 border-zinc-700 bg-zinc-900' 
                : 'text-gas border-gas/30 bg-gas/5'
            }`}>
                {experiment.type}
            </span>
            <span className="text-sm text-zinc-400 truncate max-w-[200px] md:max-w-md">
                {experiment.type === ExperimentType.TEXT ? 'Session Active' : experiment.prompt}
            </span>
        </div>
        <div className="flex gap-2 items-center">
             <button
                onClick={handleReRunClick}
                className="p-2 text-zinc-500 hover:text-gas transition-colors"
                title="Re-run Experiment"
             >
                <RotateCw size={16} />
             </button>

            {isUIOrWireframe(experiment) && (
                <button 
                    onClick={handleToggleViewMode}
                    className="p-2 text-zinc-500 hover:text-white transition-colors"
                    title={viewMode === 'PREVIEW' ? "View Source Code" : "View Preview"}
                >
                    {viewMode === 'PREVIEW' ? <Code size={16} /> : <Eye size={16} />}
                </button>
            )}
            {experiment.type === ExperimentType.IMAGE && (
                <>
                    <button 
                        onClick={handleToggleCrop}
                        className={`p-2 transition-colors ${isCropping ? 'text-gas bg-gas/10 rounded' : 'text-zinc-500 hover:text-white'}`}
                        title={isCropping ? "Cancel Cropping" : "Crop Image"}
                    >
                        <CropIcon size={16} />
                    </button>
                    <button 
                        onClick={handleDownload}
                        className="p-2 text-zinc-500 hover:text-white transition-colors"
                        title="Download Generated Image"
                    >
                        <Download size={16} />
                    </button>
                </>
            )}
            <button 
                onClick={onToggleFullScreen}
                className="p-2 text-zinc-500 hover:text-white transition-colors"
                title={isFullScreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            >
                {isFullScreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
        </div>
      </div>

      {/* Canvas Body - Now Opaque */}
      <div className={`relative w-full overflow-hidden ${isFullScreen ? 'h-[calc(100vh-60px)]' : 'h-[600px] border border-gas/20 rounded-b-lg bg-zinc-950'}`}>
        
        {/* UI / WIREFRAME PREVIEW MODE */}
        {isUIOrWireframe(experiment) && viewMode === 'PREVIEW' && (
             <div className="w-full h-full p-4 md:p-8 flex items-center justify-center overflow-auto bg-grid-pattern">
                 <div 
                    className="w-full h-full shadow-lg overflow-auto"
                    dangerouslySetInnerHTML={{ __html: experiment.content }} 
                 />
             </div>
        )}

        {/* UI / WIREFRAME CODE MODE */}
        {isUIOrWireframe(experiment) && viewMode === 'CODE' && (
            <div className="w-full h-full relative bg-zinc-950 overflow-hidden flex flex-col">
                <div className="absolute top-4 right-4 z-10">
                    <CopyButton text={experiment.content} className="bg-zinc-800 border border-zinc-700" />
                </div>
                <div className="p-6 overflow-auto h-full">
                    <pre className="text-sm text-gas/80 font-mono whitespace-pre-wrap">
                        {experiment.content}
                    </pre>
                </div>
            </div>
        )}

        {/* IMAGE MODE */}
        {experiment.type === ExperimentType.IMAGE && (
            <div className="w-full h-full flex items-center justify-center p-4 bg-zinc-950 relative group">
                {isCropping ? (
                    <div className="relative max-w-full max-h-full">
                         <ReactCrop
                            crop={crop}
                            onChange={(c) => setCrop(c)}
                            onComplete={(c) => setCompletedCrop(c)}
                            aspect={undefined}
                        >
                            <img 
                                ref={imgRef}
                                src={experiment.content} 
                                alt={experiment.prompt} 
                                className="max-w-full max-h-[calc(100vh-150px)] object-contain rounded-lg shadow-2xl ring-1 ring-gas/30" 
                            />
                        </ReactCrop>
                        
                        {/* Crop Actions Overlay */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-50">
                             <button 
                                onClick={handleCancelCrop}
                                className="px-4 py-2 bg-zinc-900/90 text-zinc-300 rounded-lg border border-zinc-700 hover:bg-zinc-800 shadow-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                             >
                                <X size={14} /> Cancel
                             </button>
                             <button 
                                onClick={handleConfirmCrop}
                                className="px-4 py-2 bg-gas text-black rounded-lg hover:bg-white shadow-[0_0_15px_rgba(var(--gas-rgb),0.4)] text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                             >
                                <Check size={14} /> Apply Crop
                             </button>
                        </div>
                    </div>
                ) : (
                    <img 
                        src={experiment.content} 
                        alt={experiment.prompt} 
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl ring-1 ring-gas/10" 
                    />
                )}
            </div>
        )}

        {/* TEXT / CHAT MODE */}
        {experiment.type === ExperimentType.TEXT && (
            experiment.messages ? (
                <ChatView messages={experiment.messages} isLoading={!!isLoading} />
            ) : (
                <TerminalBlock content={experiment.content} />
            )
        )}
      </div>
    </div>
  );
};

export default Canvas;