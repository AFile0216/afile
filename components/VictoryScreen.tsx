
import React from 'react';
import { Player } from '../types';
import NeonButton from './UI/NeonButton';
import MechaImage from './UI/MechaImage';

interface VictoryScreenProps {
  winner: Player;
  onRestart: () => void;
}

const VictoryScreen: React.FC<VictoryScreenProps> = ({ winner, onRestart }) => {
  const isP1 = winner.id === 'P1';
  const colorClass = isP1 ? 'rose' : 'cyan';
  const colorHex = isP1 ? '#f43f5e' : '#22d3ee';
  
  return (
    <div className="text-center animate-[fadeIn_1.2s_ease-out] flex flex-col items-center max-w-6xl mx-auto py-12 relative overflow-visible">
      {/* Background Celebration Rays */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] z-0 pointer-events-none opacity-20`}>
         <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-${colorClass}-500 to-transparent rotate-45`}></div>
         <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-${colorClass}-500 to-transparent -rotate-45`}></div>
      </div>

      <div className="relative mb-8 group">
        <h1 className="text-[10rem] font-orbitron font-black italic relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-500 tracking-tighter leading-none select-none drop-shadow-[0_0_50px_rgba(255,255,255,0.3)]">
          VICTORY
        </h1>
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -inset-20 bg-${colorClass}-500/20 blur-[120px] animate-pulse rounded-full -z-10`}></div>
        <div className="absolute -bottom-2 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse"></div>
      </div>

      <div className="w-full flex flex-col items-center relative z-10">
        <div className={`relative mb-12 w-[32rem] h-[32rem] bg-gradient-to-b from-${colorClass}-900/10 to-${colorClass}-500/30 rounded-full border-4 border-${colorClass}-500 shadow-[0_0_100px_rgba(${isP1 ? '244,63,94' : '34,211,238'},0.3)] group overflow-hidden`}>
          <MechaImage 
            src={winner.mecha?.imageUrl || ""} 
            alt={winner.mecha?.name || "MECHA"}
            className="w-full h-full object-contain p-12 scale-110 group-hover:scale-125 transition-transform duration-[5s] ease-in-out"
          />
          {/* Scanning lines on mecha */}
          <div className={`absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_50%,transparent_50%)] bg-[size:100%_4px] pointer-events-none opacity-30`}></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent,_rgba(0,0,0,0.6))] pointer-events-none"></div>
          
          {/* Winner Label Over Image */}
          <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 bg-${colorClass}-500 text-black px-6 py-1 font-orbitron font-black text-xl italic skew-x-[-12deg]`}>
            CHAMPION_UNIT
          </div>
        </div>

        <div className="mb-12 text-center">
          <div className={`text-${colorClass}-400 font-orbitron font-black text-sm tracking-[0.8em] uppercase mb-4 animate-bounce`}>Protocol: Dominance_Confirmed</div>
          <h2 className="text-8xl font-orbitron font-black text-white uppercase italic tracking-[0.1em] drop-shadow-lg">{winner.name}</h2>
          <p className="text-3xl font-orbitron text-slate-400 font-light mt-4 uppercase tracking-[0.4em]">// {winner.mecha?.name} Chassis Integrated //</p>
        </div>

        <div className="grid grid-cols-3 gap-10 w-full max-w-4xl mb-16">
          <div className="bg-black/60 border-2 border-white/5 p-6 rounded-2xl text-center backdrop-blur-md group hover:border-white/20 transition-all">
            <div className="text-xs text-slate-500 font-orbitron mb-2 uppercase tracking-widest">Structural_Integrity</div>
            <div className={`text-5xl font-orbitron font-black text-white italic`}>{winner.currentHp} <span className="text-xl text-slate-500 not-italic">HP</span></div>
          </div>
          <div className="bg-black/60 border-2 border-white/5 p-6 rounded-2xl text-center backdrop-blur-md group hover:border-white/20 transition-all">
            <div className="text-xs text-slate-500 font-orbitron mb-2 uppercase tracking-widest">Loadout_Complexity</div>
            <div className={`text-5xl font-orbitron font-black text-white italic`}>{winner.buffs.length} <span className="text-xl text-slate-500 not-italic">NODES</span></div>
          </div>
          <div className={`bg-${colorClass}-500/20 border-2 border-${colorClass}-500/40 p-6 rounded-2xl text-center backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.05)]`}>
            <div className="text-xs text-slate-400 font-orbitron mb-2 uppercase tracking-widest">Tactical_Grade</div>
            <div className={`text-5xl font-orbitron font-black text-${colorClass}-400 italic`}>S-RANK</div>
          </div>
        </div>

        <div className="relative group scale-125">
           <div className={`absolute -inset-4 bg-gradient-to-r from-${colorClass}-600 via-${colorClass}-400 to-${colorClass}-600 blur opacity-40 group-hover:opacity-100 transition duration-1000 animate-pulse`}></div>
           <NeonButton size="lg" onClick={onRestart}>INITIATE NEW COMBAT PROTOCOL</NeonButton>
        </div>
      </div>

      <div className="mt-24 text-[10px] font-orbitron text-slate-600 tracking-[1.5em] uppercase opacity-50">
        Transmission_End // System_Ready_For_Reboot // MechaBreak_II
      </div>
    </div>
  );
};

export default VictoryScreen;
