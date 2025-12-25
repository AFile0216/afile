
import React from 'react';
import { Mecha } from '../types';
import MechaImage from './UI/MechaImage';

interface MechaCardProps {
  mecha: Mecha;
  onClick: () => void;
}

const MechaCard: React.FC<MechaCardProps> = ({ mecha, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative bg-slate-900/60 border-2 border-slate-700 hover:border-cyan-400 transition-all duration-300 cursor-pointer overflow-hidden rounded-lg backdrop-blur-sm"
    >
      <MechaImage 
        src={mecha.imageUrl} 
        alt={mecha.name}
        containerClassName="aspect-square bg-gradient-to-b from-transparent to-slate-800/50"
        className="w-full h-full object-contain p-2 group-hover:scale-110"
      />
      
      <div className="p-3 bg-slate-900/80 relative z-10 border-t border-slate-800">
        <h3 className="text-xl font-orbitron font-bold text-cyan-300 mb-1 group-hover:text-white transition-colors">{mecha.name}</h3>
        <div className="grid grid-cols-2 gap-x-2 text-xs font-rajdhani text-slate-400">
          <span>AT: {mecha.baseStats.at}</span>
          <span>MV: {mecha.baseStats.mv}</span>
          <span>CH: {mecha.baseStats.ch}%</span>
          <span>WT: {mecha.baseStats.weight}t</span>
        </div>
      </div>

      {/* Hover decoration */}
      <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
        <div className="w-2 h-2 bg-cyan-400 animate-ping rounded-full" />
      </div>
    </div>
  );
};

export default MechaCard;
