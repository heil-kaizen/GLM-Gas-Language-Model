import React from 'react';
import { Theme } from '../types';
import { Palette } from 'lucide-react';
import { audio } from '../services/audio';

interface ThemeSelectorProps {
  currentTheme: Theme;
  onSelect: (theme: Theme) => void;
}

const THEMES: { id: Theme; color: string; label: string }[] = [
  { id: 'YELLOW', color: '#facc15', label: 'Yellow' },
  { id: 'AMBER', color: '#fbbf24', label: 'Amber' },
  { id: 'CYAN', color: '#22d3ee', label: 'Cyan' },
  { id: 'GREEN', color: '#34d399', label: 'Green' },
  { id: 'WHITE', color: '#ffffff', label: 'White' },
];

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onSelect }) => {
  const handleSelect = (t: Theme) => {
    if (t !== currentTheme) {
        audio.playClick();
        onSelect(t);
    }
  };

  return (
    <div className="flex items-center gap-2 p-1 bg-zinc-900/50 rounded-full border border-zinc-800">
      <div className="px-2 text-zinc-500">
        <Palette size={14} />
      </div>
      <div className="flex gap-1">
        {THEMES.map((t) => (
            <button
                key={t.id}
                onClick={() => handleSelect(t.id)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    currentTheme === t.id 
                    ? 'scale-110 shadow-[0_0_8px_currentColor] ring-1 ring-white/50' 
                    : 'opacity-50 hover:opacity-100 hover:scale-105'
                }`}
                style={{ backgroundColor: t.color, color: t.color }}
                title={`Theme: ${t.label}`}
            />
        ))}
      </div>
    </div>
  );
};

export default ThemeSelector;