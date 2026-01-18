import React, { useState, useEffect } from 'react';
import { Key, Check, AlertTriangle, ExternalLink } from 'lucide-react';
import { audio } from '../services/audio';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onSave }) => {
  const [key, setKey] = useState('');
  
  useEffect(() => {
    if (isOpen) {
        const stored = localStorage.getItem('GLM_API_KEY');
        if (stored) setKey(stored);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!key.trim()) return;
    audio.playSuccess();
    localStorage.setItem('GLM_API_KEY', key.trim());
    onSave();
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    // Only allow closing via backdrop if we already have a key
    if (localStorage.getItem('GLM_API_KEY')) {
        onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
        onClick={handleBackdropClick}
      />
      
      <div className="relative w-full max-w-md bg-zinc-950 border border-gas/20 rounded-xl shadow-[0_0_50px_rgba(var(--gas-rgb),0.1)] overflow-hidden p-6 md:p-8 animate-in zoom-in-95 duration-200">
        
        <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 bg-gas/10 rounded-full flex items-center justify-center mb-4 border border-gas/30 shadow-[0_0_20px_rgba(var(--gas-rgb),0.2)]">
                <Key className="text-gas" size={24} />
            </div>
            <h2 className="text-xl font-bold text-zinc-100">Authentication Required</h2>
            <p className="text-sm text-zinc-400 mt-2">
                Gas Town requires a Google Gemini API key to function. Your key is stored locally in your browser and is never sent to our servers.
            </p>
        </div>

        <div className="space-y-4">
            <div className="relative">
                <input 
                    type="password" 
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="AIza..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-gas/50 focus:ring-1 focus:ring-gas/20 transition-all font-mono text-sm"
                />
            </div>

            <button 
                onClick={handleSave}
                disabled={!key.trim()}
                className="w-full bg-gas text-black font-bold py-3 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                <Check size={18} />
                Connect Workspace
            </button>

            <div className="pt-4 border-t border-zinc-800/50 flex flex-col gap-3">
                 <a 
                    href="https://aistudio.google.com/app/apikey" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-xs text-zinc-500 hover:text-gas transition-colors"
                 >
                    Get a free API key from Google AI Studio <ExternalLink size={10} />
                 </a>
                 <div className="flex items-start gap-2 text-[10px] text-zinc-600 bg-zinc-900/50 p-3 rounded border border-zinc-800">
                    <AlertTriangle size={12} className="flex-shrink-0 mt-0.5 text-yellow-600" />
                    <p>Note: Standard usage is free. We recommend creating a new key specifically for this application.</p>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;