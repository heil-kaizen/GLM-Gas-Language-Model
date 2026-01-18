import React from 'react';
import { ExperimentState, ExperimentType } from '../types';
import { X, Clock, ChevronRight, ChevronLeft } from 'lucide-react';
import { audio } from '../services/audio';

interface HistoryPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  history: ExperimentState[];
  onSelect: (experiment: ExperimentState) => void;
  onClear: () => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ isOpen, onToggle, onClose, history, onSelect, onClear }) => {
  const handleClose = () => {
      audio.playClick();
      onClose();
  }

  return (
    <>
        {/* Backdrop for mobile */}
        {isOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden" onClick={handleClose} />
        )}
        
        <div className={`fixed right-0 top-0 bottom-0 w-80 bg-zinc-950/95 border-l border-gas/20 backdrop-blur-xl z-50 transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} shadow-[-10px_0_30px_rgba(0,0,0,0.5)]`}>
            
            {/* Toggle Handle - Visible on Desktop */}
            <button
                onClick={onToggle}
                className="hidden md:flex absolute top-1/2 -left-6 -translate-y-1/2 w-6 h-12 bg-zinc-950 border-l border-t border-b border-gas/20 rounded-l-md items-center justify-center text-zinc-500 hover:text-gas hover:bg-zinc-900 transition-colors shadow-[-5px_0_15px_rgba(0,0,0,0.3)]"
                title={isOpen ? "Collapse History" : "Expand History"}
            >
                {isOpen ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>

            <div className="flex items-center justify-between p-4 border-b border-zinc-800/50 bg-zinc-900/50">
                <div className="flex items-center gap-2 text-gas">
                    <Clock size={16} />
                    <h2 className="text-sm font-bold uppercase tracking-wider">History</h2>
                </div>
                <div className="flex gap-1">
                    {/* Trash button removed here */}
                    <button 
                        onClick={handleClose} 
                        className="p-1.5 rounded hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200 transition-colors"
                        title="Close History Panel"
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>

            <div className="overflow-y-auto h-[calc(100vh-60px)] p-3 space-y-3">
                {history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-40 text-zinc-600 gap-2">
                        <Clock size={24} className="opacity-20" />
                        <span className="text-xs">No experiments yet.</span>
                    </div>
                ) : (
                    history.slice().reverse().map((item) => (
                        <button 
                            key={item.id}
                            onClick={() => { onSelect(item); handleClose(); }}
                            className="w-full text-left p-4 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800 hover:border-gas/30 transition-all group relative overflow-hidden"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border ${
                                    item.type === ExperimentType.UI ? 'border-blue-500/20 text-blue-400 bg-blue-500/5' :
                                    item.type === ExperimentType.WIREFRAME ? 'border-zinc-500/30 text-zinc-400 bg-zinc-500/10' :
                                    item.type === ExperimentType.IMAGE ? 'border-purple-500/20 text-purple-400 bg-purple-500/5' :
                                    'border-green-500/20 text-green-400 bg-green-500/5'
                                }`}>
                                    {item.type}
                                </span>
                                <span className="text-xs text-zinc-600 font-mono">
                                    {new Date(item.timestamp).toLocaleDateString(undefined, {month:'short', day:'numeric'})} {new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </span>
                            </div>
                            <p className="text-sm text-zinc-400 line-clamp-2 group-hover:text-zinc-200 transition-colors leading-relaxed">
                                {item.prompt}
                            </p>
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-gas/50">
                                <ChevronRight size={16} />
                            </div>
                        </button>
                    ))
                )}
            </div>
        </div>
    </>
  );
};
export default HistoryPanel;