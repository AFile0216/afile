
import React from 'react';

interface NeonButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  size?: 'md' | 'lg';
}

const NeonButton: React.FC<NeonButtonProps> = ({ onClick, children, disabled, size = 'md' }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative overflow-hidden font-orbitron font-black transition-all duration-300
        ${size === 'lg' ? 'px-12 py-4 text-2xl' : 'px-8 py-3 text-lg'}
        ${disabled ? 'opacity-30 grayscale cursor-not-allowed border-slate-600' : 'hover:scale-105 active:scale-95'}
        bg-black text-cyan-400 border-2 border-cyan-400 rounded-sm
        shadow-[0_0_15px_rgba(34,211,238,0.5)] hover:shadow-[0_0_30px_rgba(34,211,238,0.8)]
        group
      `}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Glitch Overlay */}
      <div className="absolute inset-0 bg-cyan-400/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
      
      {/* Scanning Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-cyan-400 animate-[scan_2s_linear_infinite]" />
    </button>
  );
};

export default NeonButton;
