import React from 'react';
import { Code, Frame, Image as ImageIcon, MessageSquare, Info } from 'lucide-react';

const ModeGuide: React.FC = () => {
  return (
    <div className="w-full flex flex-col font-mono text-sm text-zinc-400 p-5 border border-zinc-800 bg-zinc-950/50 backdrop-blur-sm rounded-lg overflow-hidden relative shadow-[0_0_15px_rgba(0,0,0,0.3)]">
      {/* Header */}
      <div className="mb-5 text-zinc-500 font-bold tracking-widest border-b border-zinc-800 pb-2 flex justify-between items-center">
         <span className="flex items-center gap-2">
            <Info size={16} />
            <span className="text-sm">SYS_MANUAL</span>
         </span>
         <span className="text-xs opacity-50">v1.0.4</span>
      </div>

      <div className="space-y-6">
          {/* UI Mode */}
          <div className="group">
              <div className="flex items-center gap-2 text-blue-400 mb-2">
                  <Code size={16} />
                  <span className="font-bold tracking-wider text-sm">UI FABRICATION</span>
              </div>
              <p className="leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity text-zinc-300 text-sm">
                  Generates ephemeral React/HTML components. Uses Tailwind engine for production-ready styling. Ideal for high-fidelity component drafting.
              </p>
          </div>

          {/* Wireframe Mode */}
          <div className="group">
              <div className="flex items-center gap-2 text-zinc-300 mb-2">
                  <Frame size={16} />
                  <span className="font-bold tracking-wider text-sm">BLUEPRINT PROTO</span>
              </div>
              <p className="leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity text-zinc-300 text-sm">
                  Low-fidelity structural layouts. Focuses purely on spacing, hierarchy, and information density without styling distractions.
              </p>
          </div>

          {/* Image Mode */}
          <div className="group">
              <div className="flex items-center gap-2 text-purple-400 mb-2">
                  <ImageIcon size={16} />
                  <span className="font-bold tracking-wider text-sm">ASSET SYNTHESIS</span>
              </div>
              <p className="leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity text-zinc-300 text-sm">
                  Diffusion-based visual generation. Creates hero imagery, textures, and conceptual art assets for the workspace.
              </p>
          </div>

          {/* Chat Mode */}
          <div className="group">
              <div className="flex items-center gap-2 text-green-400 mb-2">
                  <MessageSquare size={16} />
                  <span className="font-bold tracking-wider text-sm">COMMAND CONSOLE</span>
              </div>
              <p className="leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity text-zinc-300 text-sm">
                  Direct neural link to GLM swarm. Handles complex reasoning, coding tasks, and context-aware assistance.
              </p>
          </div>
      </div>

      {/* Footer Decoration */}
      <div className="mt-8 pt-2 border-t border-zinc-800 flex justify-between opacity-30 text-xs">
          <span>SEC-7G</span>
          <span>READ_ONLY</span>
      </div>
    </div>
  );
};

export default ModeGuide;