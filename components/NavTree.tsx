import React, { useState, useRef, useEffect } from 'react';
import { FileText, Info, Target, GitBranch } from 'lucide-react';

interface NavTreeProps {
  onSelect: (section: string) => void;
  onOpenChange?: (isOpen: boolean) => void;
}

const NavTree: React.FC<NavTreeProps> = ({ onSelect, onOpenChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Notify parent whenever isOpen changes
  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    // Reduced to 800ms for a balance between usability and responsiveness
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 800); 
  };
  
  // Handle interaction for the entire row
  const handleItemClick = (e: React.MouseEvent, id: string) => {
      e.stopPropagation(); 
      // Clear timeout if it exists to prevent delayed closing effects
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      onSelect(id);
      setIsOpen(false);
  };

  // Handle clicks outside the component
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const menuItems = [
    { id: 'DOCS', label: 'Documentation', icon: FileText },
    { id: 'ABOUT', label: 'About', icon: Info },
    { id: 'GOAL', label: 'Goal', icon: Target },
  ];

  return (
    <div 
      ref={containerRef}
      className="relative z-50 group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Root Trigger Button */}
      <button 
        className={`flex items-center gap-3 px-5 py-2.5 rounded-lg border-2 transition-all duration-300 font-bold text-xs tracking-[0.2em] uppercase ${
            isOpen 
            ? 'border-gas text-gas bg-gas/10 shadow-[0_0_25px_rgba(var(--gas-rgb),0.2)]' 
            : 'border-gas/80 text-gas hover:border-white hover:text-white hover:shadow-[0_0_15px_rgba(var(--gas-rgb),0.1)]'
        }`}
      >
         <span>Menu</span>
         <GitBranch size={16} className={`transition-transform duration-500 ${isOpen ? 'rotate-90 scale-110' : ''}`} />
      </button>

      {/* Tree Structure Dropdown */}
      <div className={`absolute top-full right-0 pt-4 w-64 transition-all duration-300 origin-top-right ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
         
         <div className="relative flex flex-col items-end">
            
            {/* The Main Vertical Line */}
            <div className={`absolute top-0 right-[1.75rem] w-px bg-gas/60 transition-all duration-700 ease-in-out origin-top ${isOpen ? 'h-full shadow-[0_0_8px_rgba(var(--gas-rgb),0.5)]' : 'h-0 opacity-0'}`}></div>

            <div className="flex flex-col gap-3 w-full pl-4 pb-2">
                {menuItems.map((item, index) => (
                    <div 
                        key={item.id} 
                        className="relative flex items-center justify-end group/item cursor-pointer"
                        onClick={(e) => handleItemClick(e, item.id)} // Click handler on the row
                        style={{ 
                            opacity: isOpen ? 1 : 0, 
                            transform: isOpen ? 'translateX(0)' : 'translateX(10px)',
                            transition: `all 300ms ease-out ${index * 100}ms` 
                        }}
                    >
                       {/* Label Bubble - Now visual only, click handled by parent */}
                       <span className="mr-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400 group-hover/item:text-white bg-zinc-950/90 border border-zinc-800 group-hover/item:border-gas/50 px-2 py-1 rounded backdrop-blur-md transition-all shadow-lg text-right group-hover/item:bg-zinc-900 group-active/item:scale-95">
                            {item.label}
                       </span>

                       {/* Connector Line */}
                       <div className="w-4 h-px bg-gas/40 mr-0 transition-all group-hover/item:bg-gas/80 group-hover/item:w-6"></div>

                       {/* Node Button */}
                       <button 
                            onClick={(e) => handleItemClick(e, item.id)} // Explicit handler on button too
                            className="relative z-10 w-8 h-8 rounded-full bg-zinc-950 border border-gas/50 group-hover/item:border-white group-hover/item:bg-gas text-gas group-hover/item:text-black flex items-center justify-center transition-all shadow-[0_0_10px_rgba(0,0,0,0.5)] group-hover/item:shadow-[0_0_20px_rgba(var(--gas-rgb),0.6)]"
                       >
                            <item.icon size={14} />
                       </button>
                       
                       {/* Dot */}
                       <div className="absolute right-[1.65rem] top-1/2 -translate-y-1/2 w-1 h-1 bg-gas rounded-full shadow-[0_0_5px_rgba(var(--gas-rgb),0.8)]"></div>
                    </div>
                ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default NavTree;