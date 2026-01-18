import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ExperimentType, AgentMood } from '../types';
import { ArrowUp, Image as ImageIcon, Code, MessageSquare, Loader2, Plus, Paperclip, X, Zap, Frame } from 'lucide-react';
import { audio } from '../services/audio';

interface InputBarProps {
  onSubmit: (prompt: string, type: ExperimentType, imageBase64?: string, mood?: AgentMood) => void;
  isLoading: boolean;
  onReset: () => void;
  activeType?: ExperimentType;
}

const InputBar: React.FC<InputBarProps> = ({ onSubmit, isLoading, onReset, activeType }) => {
  const [prompt, setPrompt] = useState('');
  const [type, setType] = useState<ExperimentType>(ExperimentType.UI);
  const [mood, setMood] = useState<AgentMood>(AgentMood.STOIC);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync internal type with active experiment if it exists
  useEffect(() => {
    if (activeType) {
        setType(activeType);
    }
  }, [activeType]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [prompt]);

  const handleTypeChange = (newType: ExperimentType) => {
    if (type !== newType) {
        audio.playSwitch();
        setType(newType);
    }
  };

  const handleMoodChange = (newMood: AgentMood) => {
    audio.playClick();
    setMood(newMood);
  }

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      audio.playClick();
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Paste Event
  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        e.preventDefault();
        const blob = items[i].getAsFile();
        if (blob) {
          audio.playClick();
          const reader = new FileReader();
          reader.onloadend = () => {
            setSelectedImage(reader.result as string);
          };
          reader.readAsDataURL(blob);
        }
        break; // Only take the first image
      }
    }
  };

  const removeImage = () => {
    audio.playClick();
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = useCallback(() => {
    if ((!prompt.trim() && !selectedImage) || isLoading) return;
    
    // Pass prompt, optional image, and mood
    onSubmit(prompt, type, selectedImage || undefined, mood);
    
    setPrompt('');
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    
    // In Chat mode, we usually want to keep focus on input
    if (type === ExperimentType.TEXT && textareaRef.current) {
        setTimeout(() => textareaRef.current?.focus(), 50);
    }
  }, [prompt, selectedImage, isLoading, onSubmit, type, mood]);

  const handleResetClick = () => {
    setPrompt('');
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onReset(); // App.tsx handles the sound for reset via prop
    if (textareaRef.current) {
        textareaRef.current.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 md:p-8 flex justify-center items-end z-50 pointer-events-none">
      <div className="w-full max-w-3xl bg-zinc-900/90 backdrop-blur-md border border-gas/30 rounded-2xl shadow-[0_0_30px_rgba(var(--gas-rgb),0.05)] p-2 pointer-events-auto transition-all duration-300 focus-within:border-gas/50 focus-within:ring-1 focus-within:ring-gas/20">
        
        {/* Mode Toggles */}
        <div className="flex flex-wrap gap-2 mb-2 px-2 items-center justify-between">
            <div className="flex gap-2 items-center">
                <button 
                    onClick={handleResetClick}
                    className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full transition-all border border-zinc-700 bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-700/80 hover:border-zinc-600 mr-1"
                    title="Start New Experiment"
                >
                    <Plus size={14} />
                    <span className="hidden sm:inline">New</span>
                </button>
                
                <div className="w-px h-4 bg-zinc-800 mx-1"></div>

                <button 
                    onClick={() => handleTypeChange(ExperimentType.UI)}
                    title="Switch to UI Generation Mode"
                    className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full transition-all border ${type === ExperimentType.UI ? 'bg-gas/10 text-gas border-gas/40 shadow-[0_0_10px_rgba(var(--gas-rgb),0.1)]' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
                >
                    <Code size={14} />
                    UI
                </button>
                <button 
                    onClick={() => handleTypeChange(ExperimentType.WIREFRAME)}
                    title="Switch to Wireframe Mode"
                    className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full transition-all border ${type === ExperimentType.WIREFRAME ? 'bg-gas/10 text-gas border-gas/40 shadow-[0_0_10px_rgba(var(--gas-rgb),0.1)]' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
                >
                    <Frame size={14} />
                    Wireframe
                </button>
                <button 
                    onClick={() => handleTypeChange(ExperimentType.IMAGE)}
                    title="Switch to Image Generation Mode"
                    className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full transition-all border ${type === ExperimentType.IMAGE ? 'bg-gas/10 text-gas border-gas/40 shadow-[0_0_10px_rgba(var(--gas-rgb),0.1)]' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
                >
                    <ImageIcon size={14} />
                    Image
                </button>
                <button 
                    onClick={() => handleTypeChange(ExperimentType.TEXT)}
                    title="Switch to Chat Mode"
                    className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full transition-all border ${type === ExperimentType.TEXT ? 'bg-gas/10 text-gas border-gas/40 shadow-[0_0_10px_rgba(var(--gas-rgb),0.1)]' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
                >
                    <MessageSquare size={14} />
                    Chat
                </button>
            </div>

            {/* Mood Selector (Only for TEXT mode) */}
            {type === ExperimentType.TEXT && (
                 <div className="flex items-center gap-1">
                    <Zap size={12} className="text-gas/50" />
                    <select 
                        value={mood} 
                        onChange={(e) => handleMoodChange(e.target.value as AgentMood)}
                        className="bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs uppercase font-bold rounded px-2 py-1 focus:outline-none focus:border-gas/50 cursor-pointer hover:bg-zinc-700"
                    >
                        <option value={AgentMood.STOIC}>Stoic</option>
                        <option value={AgentMood.HAPPY}>Happy</option>
                        <option value={AgentMood.ANGER}>Anger</option>
                        <option value={AgentMood.DEPRESSED}>Depressed</option>
                        <option value={AgentMood.FUNNY}>Funny</option>
                    </select>
                 </div>
            )}
        </div>
        
        {/* Image Preview */}
        {selectedImage && (
            <div className="px-3 pb-2 flex">
                <div className="relative group">
                    <img src={selectedImage} alt="Reference" className="h-16 w-16 object-cover rounded-lg border border-gas/30" />
                    <button 
                        onClick={removeImage}
                        title="Remove attached image"
                        className="absolute -top-2 -right-2 p-1 bg-zinc-800 text-zinc-400 rounded-full hover:bg-red-500/20 hover:text-red-400 border border-zinc-700 transition-colors"
                    >
                        <X size={12} />
                    </button>
                </div>
            </div>
        )}

        <div className="relative flex items-end gap-2 bg-black/40 rounded-xl p-1 border border-zinc-800/50 focus-within:border-gas/30 transition-colors">
          {/* File Input for Image/Text/UI Mode */}
          <input 
              type="file" 
              ref={fileInputRef}
              className="hidden" 
              accept="image/png, image/jpeg, image/webp"
              onChange={handleFileChange}
          />
          <button
              onClick={() => { audio.playClick(); fileInputRef.current?.click(); }}
              className="mb-1 ml-1 p-2 rounded-lg text-zinc-400 hover:text-gas hover:bg-gas/10 transition-all duration-200"
              title="Upload reference image or paste from clipboard"
          >
              <Paperclip size={20} />
          </button>

          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder={
                selectedImage ? `Context for this asset (${type})...` : 
                type === ExperimentType.UI ? "Describe UI component..." :
                type === ExperimentType.WIREFRAME ? "Describe blueprint layout..." :
                type === ExperimentType.IMAGE ? "Describe asset to generate..." :
                "Instruct the agent swarm..."
            }
            className="w-full bg-transparent text-base md:text-lg text-zinc-200 placeholder-zinc-600 px-4 py-3 min-h-[50px] max-h-[200px] resize-none focus:outline-none"
            rows={1}
          />
          <button
            onClick={handleSubmit}
            disabled={isLoading || (!prompt.trim() && !selectedImage)}
            title="Execute Command"
            className="mb-1 mr-1 p-2 rounded-lg bg-gas text-black hover:bg-white disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed transition-all duration-200 flex-shrink-0"
          >
            {isLoading ? <Loader2 className="animate-spin" size={24} /> : <ArrowUp size={24} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InputBar;