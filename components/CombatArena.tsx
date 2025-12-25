
import React, { useState, useEffect, useMemo } from 'react';
import { Player, CombatLog, Buff, CardTier } from '../types';
import MechaImage from './UI/MechaImage';

interface CombatArenaProps {
  p1: Player;
  p2: Player;
  roundNum: number;
  onComplete: (hp1: number, hp2: number) => void;
}

const CombatArena: React.FC<CombatArenaProps> = ({ p1, p2, roundNum, onComplete }) => {
  const [logs, setLogs] = useState<CombatLog[]>([]);
  const [hp1, setHp1] = useState(p1.currentHp);
  const [hp2, setHp2] = useState(p2.currentHp);
  const [fighting, setFighting] = useState(false);
  const [phase, setPhase] = useState(0);
  
  // Animation states
  const [p1Anim, setP1Anim] = useState<string>('');
  const [p2Anim, setP2Anim] = useState<string>('');
  const [arenaAnim, setArenaAnim] = useState<string>('');
  const [activeMessage, setActiveMessage] = useState<{ value: number, label: string, type: 'crit' | 'norm', attacker: 'P1' | 'P2' } | null>(null);

  const calculateDamage = (attacker: Player, defender: Player): { damage: number; isCrit: boolean } => {
    if (!attacker.mecha) return { damage: 0, isCrit: false };
    let atk = attacker.mecha.baseStats.at;
    let dmgMod = 1.0;
    let critChance = attacker.mecha.baseStats.ch / 100;
    attacker.buffs.forEach(b => {
      if (b.effects.atBonus) atk += b.effects.atBonus;
      if (b.effects.dmgMod) dmgMod *= b.effects.dmgMod;
      if (b.effects.chBonus) critChance += (b.effects.chBonus / 100);
    });
    const isCrit = Math.random() < critChance;
    const baseDamage = atk * dmgMod;
    const finalDamage = Math.floor(baseDamage * (isCrit ? 1.5 : 1) * (0.9 + Math.random() * 0.2));
    return { damage: finalDamage, isCrit };
  };

  const runSimulation = async () => {
    setFighting(true);
    let currentHp1 = hp1;
    let currentHp2 = hp2;
    const newLogs: CombatLog[] = [];

    await new Promise(r => setTimeout(r, 1200));

    for (let i = 0; i < 3; i++) {
      if (currentHp1 <= 0 || currentHp2 <= 0) break;
      setPhase(i + 1);

      // --- P1 TURN ---
      // Attacker Animation
      setP1Anim('animate-attacker-p1');
      const res1 = calculateDamage(p1, p2);
      
      setTimeout(() => {
        // Defender Impact Animation
        setP2Anim('animate-recoil-p2 animate-hit-flash'); 
        setArenaAnim('animate-screen-shake'); 
        currentHp2 = Math.max(0, currentHp2 - res1.damage);
        setHp2(currentHp2);
        setActiveMessage({ 
          value: res1.damage,
          label: res1.isCrit ? 'CORE DESTROYED' : 'KINETIC STRIKE', 
          type: res1.isCrit ? 'crit' : 'norm',
          attacker: 'P1' 
        });
      }, 160); // Trigger mid-lunge

      newLogs.push({ 
        round: i+1, 
        attacker: 'P1', 
        damage: res1.damage, 
        isCrit: res1.isCrit, 
        message: `P1 UNIT ATTACKING // DAMAGE:` 
      });
      setLogs([...newLogs]);
      
      await new Promise(r => setTimeout(r, 1800));
      setP1Anim('');
      setP2Anim('');
      setArenaAnim('');
      setActiveMessage(null);

      if (currentHp2 <= 0) break;

      // --- P2 TURN ---
      // Attacker Animation
      setP2Anim('animate-attacker-p2');
      const res2 = calculateDamage(p2, p1);
      
      setTimeout(() => {
        // Defender Impact Animation
        setP1Anim('animate-recoil-p1 animate-hit-flash'); 
        setArenaAnim('animate-screen-shake'); 
        currentHp1 = Math.max(0, currentHp1 - res2.damage);
        setHp1(currentHp1);
        setActiveMessage({ 
            value: res2.damage,
            label: res2.isCrit ? 'CORE DESTROYED' : 'KINETIC STRIKE', 
            type: res2.isCrit ? 'crit' : 'norm',
            attacker: 'P2' 
        });
      }, 160); // Trigger mid-lunge

      newLogs.push({ 
        round: i+1, 
        attacker: 'P2', 
        damage: res2.damage, 
        isCrit: res2.isCrit, 
        message: `P2 UNIT ATTACKING // DAMAGE:` 
      });
      setLogs([...newLogs]);
      
      await new Promise(r => setTimeout(r, 1800));
      setP1Anim('');
      setP2Anim('');
      setArenaAnim('');
      setActiveMessage(null);
    }

    setFighting(false);
    setTimeout(() => onComplete(currentHp1, currentHp2), 1500);
  };

  useEffect(() => {
    runSimulation();
  }, []);

  return (
    <div className={`w-full max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[80vh] relative perspective-1000 ${arenaAnim}`}>
      
      {/* Top Layer Action Text */}
      <div className="fixed inset-0 z-[500] pointer-events-none flex flex-col items-center justify-center">
         {activeMessage && (
            <div className="animate-damage-float flex flex-col items-center">
              <div className="font-orbitron text-2xl font-normal text-white uppercase tracking-[0.8em] mb-4 text-center">
                {activeMessage.label}
              </div>
              <div className="flex items-center space-x-6">
                 <span className="text-red-600 font-black text-[14rem] leading-none italic font-orbitron drop-shadow-[0_0_40px_rgba(220,38,38,0.6)]">
                    {activeMessage.value}
                 </span>
                 <span className="text-white font-normal text-5xl tracking-tighter uppercase italic opacity-80 mt-12">PTS</span>
              </div>
              {activeMessage.type === 'crit' && (
                <div className="mt-8 text-yellow-400 font-black text-3xl tracking-[1em] uppercase animate-pulse">
                  CRITICAL_STRIKE
                </div>
              )}
            </div>
         )}
      </div>

      <div className="w-full flex justify-between items-center gap-12 h-[55vh] relative">
        
        {/* P1 Chassis Hub */}
        <div className={`w-[38%] h-full transition-all duration-700 animate-slide-left flex flex-col`}>
          <div className={`relative flex-1 bg-slate-950/95 border-2 ${activeMessage?.attacker === 'P1' ? 'border-rose-500 ring-2 ring-rose-500/50 z-50' : 'border-slate-800 z-10'} rounded-3xl p-8 flex flex-col overflow-hidden shadow-2xl transition-all duration-300 ${p1Anim}`}>
            <div className="flex justify-between items-end mb-6 z-10">
               <div>
                 <div className="text-rose-500 font-orbitron text-[10px] font-bold tracking-widest uppercase mb-1">UNIT_01 // STABLE</div>
                 <div className="text-4xl font-orbitron font-black text-white italic uppercase tracking-tighter">{p1.mecha?.name}</div>
               </div>
               <div className="text-right">
                 <div className="text-3xl font-orbitron font-black text-rose-500 italic leading-none">{hp1}</div>
               </div>
            </div>
            <div className="h-4 bg-slate-900 rounded-full border border-slate-700 p-0.5 mb-8 z-10">
               <div className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-500 rounded-full" style={{ width: `${(hp1 / p1.maxHp) * 100}%` }}></div>
            </div>
            {/* Base Scale 1.15 */}
            <MechaImage src={p1.mecha?.imageUrl || ""} alt="P1" className="flex-1 object-contain brightness-125 z-10 scale-115" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 blur-3xl rounded-full"></div>
          </div>
        </div>

        {/* Center Engagement Area */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-12 select-none">
           <div className="text-[12rem] font-orbitron font-black italic opacity-5 tracking-tighter leading-none select-none pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             VS
           </div>
           <div className="flex flex-col items-center z-10">
              <div className="px-10 py-4 bg-black/95 border-2 border-white/10 rounded-xl font-orbitron text-white font-black tracking-[0.8em] text-lg uppercase italic shadow-2xl">
                PHASE_0{phase}
              </div>
              <div className="mt-8 flex space-x-4">
                {[1, 2, 3].map(p => (
                  <div key={p} className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${phase >= p ? 'bg-white shadow-[0_0_20px_white] scale-150 border-white' : 'bg-transparent border-slate-800'}`}></div>
                ))}
              </div>
           </div>
        </div>

        {/* P2 Chassis Hub */}
        <div className={`w-[38%] h-full transition-all duration-700 animate-slide-right flex flex-col`}>
           <div className={`relative flex-1 bg-slate-950/95 border-2 ${activeMessage?.attacker === 'P2' ? 'border-cyan-500 ring-2 ring-cyan-500/50 z-50' : 'border-slate-800 z-10'} rounded-3xl p-8 flex flex-col overflow-hidden shadow-2xl transition-all duration-300 text-right ${p2Anim}`}>
            <div className="flex justify-between items-end mb-6 z-10 flex-row-reverse">
               <div>
                 <div className="text-cyan-500 font-orbitron text-[10px] font-bold tracking-widest uppercase mb-1">UNIT_02 // STABLE</div>
                 <div className="text-4xl font-orbitron font-black text-white italic uppercase tracking-tighter">{p2.mecha?.name}</div>
               </div>
               <div className="text-left">
                 <div className="text-3xl font-orbitron font-black text-cyan-500 italic leading-none">{hp2}</div>
               </div>
            </div>
            <div className="h-4 bg-slate-900 rounded-full border border-slate-700 p-0.5 mb-8 z-10">
               <div className="h-full bg-gradient-to-l from-cyan-600 to-cyan-400 transition-all duration-500 rounded-full ml-auto" style={{ width: `${(hp2 / p2.maxHp) * 100}%` }}></div>
            </div>
            {/* Base Scale 1.15 */}
            <MechaImage src={p2.mecha?.imageUrl || ""} alt="P2" className="flex-1 object-contain brightness-125 z-10 scale-115" />
            <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Centered Tactical Feed */}
      <div className="w-full mt-10 bg-black/95 border border-slate-800 rounded-xl h-48 p-6 overflow-y-auto custom-scrollbar relative z-20">
        <div className="flex flex-col items-center space-y-4">
          {logs.map((log, i) => (
            <div key={i} className={`w-full max-w-4xl py-3 px-6 rounded border-l-4 ${log.attacker === 'P1' ? 'border-rose-500 bg-rose-500/5' : 'border-cyan-500 bg-cyan-500/5'} flex items-center justify-between font-normal text-white text-xl animate-[slideIn_0.3s_ease-out]`}>
              <span className="opacity-40 font-orbitron text-[10px]">T_NODE_{i+102}</span>
              <div className="flex-1 text-center">
                {log.message} <span className="text-red-500 font-black text-3xl mx-2">{log.damage}</span> <span className="text-red-500 font-black">PTS</span>
              </div>
              <span className={`text-[10px] font-black tracking-widest ${log.isCrit ? 'text-yellow-400' : 'opacity-0'}`}>CRITICAL</span>
            </div>
          ))}
          {fighting && <div className="text-[10px] font-orbitron text-slate-600 animate-pulse tracking-[0.6em] mt-4">COMPUTING_KINETIC_RESULTS...</div>}
        </div>
      </div>
    </div>
  );
};

export default CombatArena;
