
import React, { useState, useEffect, useMemo } from 'react';
import { Buff, CardTier, Player, Mecha } from '../types';
import { BUFFS } from '../constants';
import NeonButton from './UI/NeonButton';
import MechaImage from './UI/MechaImage';

interface DraftingBoardProps {
  p1: Player;
  p2: Player;
  onComplete: (p1Buffs: Buff[], p2Buffs: Buff[]) => void;
}

const DraftingBoard: React.FC<DraftingBoardProps> = ({ p1, p2, onComplete }) => {
  const [pool, setPool] = useState<{ buff: Buff; owner: 'P1' | 'P2' | null; revealed: boolean }[]>([]);
  const [turn, setTurn] = useState<'P1' | 'P2'>('P1');
  const [p1Picks, setP1Picks] = useState<Buff[]>([]);
  const [p2Picks, setP2Picks] = useState<Buff[]>([]);
  const [isFlipping, setIsFlipping] = useState<number | null>(null);
  const [showcasedBuff, setShowcasedBuff] = useState<Buff | null>(null);
  const [pickFeedback, setPickFeedback] = useState<{player: 'P1' | 'P2', type: 'hp' | 'at' | 'ch' | 'mv'} | null>(null);
  const [flyingParticles, setFlyingParticles] = useState<{ player: 'P1' | 'P2', tier: CardTier, count: number } | null>(null);
  const [isDecrypting, setIsDecrypting] = useState<number | null>(null);

  const LOGO_URL = "https://static-ssg-public-prod.seasungames.cn/-ref/p/zt/2025/03/21/pbm/website/251118170207/assets/img/mecha-logo-4b03e25f.png.webp";

  useEffect(() => {
    // Initial pool shuffle - 12 cards for a balanced 4x3 grid
    const shuffled = [...BUFFS].sort(() => 0.5 - Math.random()).slice(0, 12);
    setPool(shuffled.map(b => ({ buff: b, owner: null, revealed: false })));
  }, []);

  const handlePick = async (index: number) => {
    if (pool[index].owner || isDecrypting !== null || isFlipping !== null || showcasedBuff !== null) return;
    if (p1Picks.length >= 3 && p2Picks.length >= 3) return;
    
    const pickedBuff = pool[index].buff;
    const currentPlayer = turn;

    // Start Decryption phase (Identical for all cards)
    setIsDecrypting(index);
    await new Promise(r => setTimeout(r, 800));
    setIsDecrypting(null);

    // Start Flip phase
    setIsFlipping(index);
    await new Promise(r => setTimeout(r, 400));

    const newPool = [...pool];
    newPool[index].owner = currentPlayer;
    newPool[index].revealed = true;
    setPool(newPool);

    // Showcasing card with tier-specific intensity (NOW rarity is revealed)
    setShowcasedBuff(pickedBuff);
    const showcaseDuration = pickedBuff.tier === CardTier.T3 ? 3500 : pickedBuff.tier === CardTier.T2 ? 1800 : 1200;
    await new Promise(r => setTimeout(r, showcaseDuration));
    
    // Trigger Guidance Animation
    setFlyingParticles({ 
      player: currentPlayer, 
      tier: pickedBuff.tier,
      count: pickedBuff.tier === CardTier.T3 ? 12 : pickedBuff.tier === CardTier.T2 ? 5 : 3
    });
    
    await new Promise(r => setTimeout(r, 1000));
    setFlyingParticles(null);
    setShowcasedBuff(null);

    // Pulse the mecha stat that changed
    const effectType = pickedBuff.effects.hpBonus ? 'hp' : pickedBuff.effects.atBonus ? 'at' : pickedBuff.effects.chBonus ? 'ch' : 'mv';
    setPickFeedback({ player: currentPlayer, type: effectType });
    setTimeout(() => setPickFeedback(null), 1000);

    if (currentPlayer === 'P1') {
      setP1Picks([...p1Picks, pickedBuff]);
      if (p2Picks.length < 3) setTurn('P2');
    } else {
      setP2Picks([...p2Picks, pickedBuff]);
      if (p1Picks.length < 3) setTurn('P1');
    }
    setTimeout(() => setIsFlipping(null), 400);
  };

  const getTierStyles = (tier: CardTier) => {
    switch (tier) {
      case CardTier.T1: return 'border-emerald-500 text-emerald-400 bg-emerald-950/40 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
      case CardTier.T2: return 'border-blue-500/50 text-blue-400 bg-blue-950/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]';
      case CardTier.T3: return 'border-yellow-400 text-yellow-300 bg-yellow-950/80 shadow-[0_0_80px_rgba(234,179,8,1)] ring-4 ring-yellow-400/20';
      default: return 'border-slate-700 text-slate-400 bg-slate-900/50';
    }
  };

  const getTierColorClass = (tier: CardTier) => {
    switch (tier) {
      case CardTier.T1: return 'emerald';
      case CardTier.T2: return 'blue';
      case CardTier.T3: return 'yellow';
      default: return 'slate';
    }
  };

  const calculateStats = (mecha: Mecha | undefined, buffs: Buff[]) => {
    if (!mecha) return { hp: 0, at: 0, ch: 0, mv: 0 };
    let hp = mecha.baseStats.hp;
    let at = mecha.baseStats.at;
    let ch = mecha.baseStats.ch;
    let mv = mecha.baseStats.mv;
    
    buffs.forEach(b => {
      if (b.effects.hpBonus) hp += b.effects.hpBonus;
      if (b.effects.atBonus) at += b.effects.atBonus;
      if (b.effects.chBonus) ch += b.effects.chBonus;
      if (b.effects.mvBonus) mv += b.effects.mvBonus;
      if (b.effects.dmgMod) at = Math.floor(at * b.effects.dmgMod);
    });
    return { hp, at, ch, mv };
  };

  const p1Stats = useMemo(() => calculateStats(p1.mecha, p1Picks), [p1.mecha, p1Picks]);
  const p2Stats = useMemo(() => calculateStats(p2.mecha, p2Picks), [p2.mecha, p2Picks]);

  const isDraftComplete = p1Picks.length === 3 && p2Picks.length === 3;

  const StatMonitor = ({ stats, color, player }: { stats: any, color: string, player: 'P1' | 'P2' }) => {
    const isActive = pickFeedback?.player === player;
    return (
      <div className={`grid grid-cols-2 gap-3 font-orbitron text-[11px] p-4 border-2 border-${color}-500/30 bg-black/60 rounded-lg shadow-inner`}>
        {['hp', 'at', 'ch', 'mv'].map((stat) => (
          <div key={stat} className={`flex flex-col transition-all duration-300 ${isActive && pickFeedback?.type === stat ? `animate-stat-pulse text-white scale-110` : 'text-slate-400'}`}>
            <span className="text-[9px] uppercase tracking-tighter opacity-70">
              {stat === 'hp' ? 'Hull Integrity' : stat === 'at' ? 'Attack Output' : stat === 'ch' ? 'Precision' : 'Mobility'}
            </span>
            <span className={`text-base font-black italic ${isActive && pickFeedback?.type === stat ? 'text-white' : 'text-slate-200'}`}>
              {stats[stat]}{stat === 'ch' ? '%' : ''}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full grid grid-cols-12 gap-6 items-stretch min-h-[90vh] relative">
      
      {/* High-Vis Particle Streams */}
      {flyingParticles && (
        <div className="fixed inset-0 z-[300] pointer-events-none flex items-center justify-center">
            {Array.from({ length: flyingParticles.count }).map((_, i) => (
                <div 
                  key={i}
                  className={`absolute w-4 h-4 rounded-full blur-sm ${flyingParticles.tier === CardTier.T3 ? 'bg-yellow-400 shadow-[0_0_20px_#facc15]' : flyingParticles.tier === CardTier.T2 ? 'bg-blue-400' : 'bg-emerald-400'} ${flyingParticles.player === 'P1' ? 'animate-fly-p1' : 'animate-fly-p2'}`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                ></div>
            ))}
        </div>
      )}

      {/* Acquisition Showcase Overlay */}
      {showcasedBuff && (
        <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-3xl animate-[fadeIn_0.3s_ease-out]`}>
          <div className="relative max-w-lg w-full p-8 flex flex-col items-center">
            <div className={`absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-${getTierColorClass(showcasedBuff.tier)}-500 animate-pulse`} />
            <div className={`absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-${getTierColorClass(showcasedBuff.tier)}-500 animate-pulse`} />
            <div className={`absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-${getTierColorClass(showcasedBuff.tier)}-500 animate-pulse`} />
            <div className={`absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-${getTierColorClass(showcasedBuff.tier)}-500 animate-pulse`} />

            <div className="text-center mb-12 relative z-10">
              <div className={`font-orbitron font-black text-2xl tracking-[0.6em] mb-4 text-${getTierColorClass(showcasedBuff.tier)}-400 uppercase`}>
                {showcasedBuff.tier === CardTier.T3 ? 'LEGENDARY_CORE' : showcasedBuff.tier === CardTier.T2 ? 'ADVANCED_MOD' : 'BASIC_NODE'}
              </div>
              <div className={`h-1 bg-gradient-to-r from-transparent via-${getTierColorClass(showcasedBuff.tier)}-500 to-transparent w-full opacity-60`} />
            </div>

            <div className={`
              w-full h-[32rem] rounded-2xl border-4 p-10 flex flex-col items-center justify-center transform transition-all duration-300
              ${getTierStyles(showcasedBuff.tier)}
              ${showcasedBuff.tier === CardTier.T1 ? 'animate-t1-entry' : ''}
              ${showcasedBuff.tier === CardTier.T2 ? 'animate-t2-weak' : ''}
              ${showcasedBuff.tier === CardTier.T3 ? 'animate-t3-supernova' : ''}
            `}>
              <div className="flex justify-between items-center w-full mb-8">
                <div className={`text-2xl font-black tracking-[0.4em] bg-white/10 px-6 py-2 rounded border border-${getTierColorClass(showcasedBuff.tier)}-500/50`}>
                    LV_{showcasedBuff.tier}
                </div>
                <div className="text-base font-orbitron opacity-50 tracking-widest uppercase">ID_{showcasedBuff.id.toUpperCase()}</div>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center text-center w-full">
                <div className={`text-6xl font-orbitron font-black text-white uppercase italic tracking-tighter mb-10 leading-none drop-shadow-2xl`}>
                  {showcasedBuff.name}
                </div>
                <div className="text-2xl font-medium text-slate-100 leading-relaxed italic max-w-md">
                  "{showcasedBuff.description}"
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Player 1 HUD */}
      <div className={`col-span-3 flex flex-col p-6 rounded-2xl border-2 transition-all duration-500 ${turn === 'P1' && !isDraftComplete ? 'border-rose-500 bg-rose-500/20 shadow-[0_0_40px_rgba(244,63,94,0.3)]' : 'border-slate-800 bg-black/50 opacity-60'}`}>
        <div className="flex items-center space-x-3 mb-6">
           <div className={`w-3 h-3 rounded-full bg-rose-500 ${turn === 'P1' ? 'animate-ping' : ''}`}></div>
           <div className="text-rose-500 font-orbitron font-black text-sm tracking-widest uppercase italic">P1: ACTIVE_LINK</div>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <MechaImage 
            src={p1.mecha?.imageUrl || ""} 
            alt="P1" 
            containerClassName="flex-1 bg-gradient-to-t from-rose-900/20 to-transparent mb-6 rounded-2xl border border-rose-500/10"
            className="w-full h-full object-contain"
          />
          <h2 className="text-3xl font-orbitron font-black text-white mb-6 uppercase tracking-tighter italic border-b-2 border-rose-500/50 pb-2">{p1.mecha?.name}</h2>
          <StatMonitor stats={p1Stats} color="rose" player="P1" />
          <div className="mt-8 space-y-2 flex-1">
            {[0, 1, 2].map(i => (
              <div key={i} className={`h-24 rounded-lg border-2 flex items-center px-4 ${p1Picks[i] ? getTierStyles(p1Picks[i].tier) : 'border-slate-800 border-dashed opacity-30'}`}>
                {p1Picks[i] ? (
                  <div className="flex-1">
                    <div className="text-base font-black uppercase tracking-tight text-white">{p1Picks[i].name}</div>
                    <div className="text-[10px] opacity-60 italic">{p1Picks[i].description}</div>
                  </div>
                ) : <div className="w-full text-center text-[10px] text-slate-700">EMPTY_SLOT</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center Grid Pool - Strictly Identical Unselected Cards */}
      <div className="col-span-6 flex flex-col px-4">
        <div className="text-center mb-10">
           <h2 className="text-5xl font-orbitron font-black text-white italic tracking-[0.2em] uppercase">Tactical Selection</h2>
           <p className="text-xs font-orbitron text-cyan-400 tracking-[0.4em] uppercase mt-4">Node Integration Phase: // Choose Blindly //</p>
        </div>
        
        <div className="grid grid-cols-4 gap-4 mb-8 flex-1 content-center">
          {pool.map((item, idx) => (
            <div 
              key={idx}
              onClick={() => handlePick(idx)}
              className={`relative h-[18rem] transition-all duration-700 preserve-3d ${isFlipping === idx || item.revealed ? 'rotate-y-180' : 'cursor-pointer hover:scale-105 active:scale-95'}`}
            >
              {/* Card Front: Only revealed after selection */}
              <div className={`absolute inset-0 backface-hidden rotate-y-180 rounded-xl border-2 p-4 flex flex-col ${item.owner ? 'opacity-30' : ''} ${getTierStyles(item.buff.tier)}`}>
                <div className="text-[10px] font-black tracking-widest bg-white/10 px-2 py-0.5 rounded w-fit mb-2">LV_{item.buff.tier}</div>
                <div className="text-lg font-orbitron font-black text-white uppercase italic leading-tight mb-2">{item.buff.name}</div>
                <div className="text-xs text-slate-200 italic line-clamp-4">{item.buff.description}</div>
                {item.owner && (
                  <div className={`mt-auto text-center font-black border-t pt-2 text-[10px] uppercase ${item.owner === 'P1' ? 'text-rose-500' : 'text-cyan-500'}`}>COLLECTED_{item.owner}</div>
                )}
              </div>
              
              {/* Card Back: STICKLY IDENTICAL FOR ALL TIERS */}
              <div className={`
                absolute inset-0 backface-hidden rounded-xl border-2 border-slate-700 bg-slate-900 flex flex-col items-center justify-center p-6 shadow-xl overflow-hidden
                ${isDecrypting === idx ? 'animate-pulse bg-cyan-900/40 border-cyan-400' : ''}
              `}>
                {/* Scanning lines effect */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.4)_50%)] bg-[size:100%_4px] opacity-20 pointer-events-none"></div>
                
                {isDecrypting === idx ? (
                  <div className="flex flex-col items-center">
                    <div className="text-[10px] font-orbitron text-cyan-400 animate-pulse mb-2">DECRYPTING...</div>
                    <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-cyan-500 animate-[loading_0.8s_linear_forwards]"></div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 border-2 border-slate-700 rounded-full flex items-center justify-center mb-4 relative">
                        <img src={LOGO_URL} alt="Node" className="w-10 h-10 object-contain opacity-20 grayscale brightness-200" />
                        <div className="absolute inset-0 border border-slate-700 rounded-full scale-125 opacity-20"></div>
                    </div>
                    <div className="text-[10px] font-orbitron text-slate-500 font-bold tracking-[0.2em] uppercase">Encrypted Node</div>
                  </>
                )}
                
                {/* Corner decorative bracket */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-slate-800"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-slate-800"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center pb-6">
            <NeonButton disabled={!isDraftComplete || showcasedBuff !== null} onClick={() => onComplete(p1Picks, p2Picks)} size="lg">
              {isDraftComplete ? 'INITIATE BATTLE' : `PILOT 0${turn === 'P1' ? '1' : '2'} TURN`}
            </NeonButton>
        </div>
      </div>

      {/* Player 2 HUD */}
      <div className={`col-span-3 flex flex-col p-6 rounded-2xl border-2 transition-all duration-500 ${turn === 'P2' && !isDraftComplete ? 'border-cyan-500 bg-cyan-500/20 shadow-[0_0_40px_rgba(34,211,238,0.3)]' : 'border-slate-800 bg-black/50 opacity-60'}`}>
        <div className="flex items-center justify-end space-x-3 mb-6">
           <div className="text-cyan-500 font-orbitron font-black text-sm tracking-widest uppercase italic">P2: ACTIVE_LINK</div>
           <div className={`w-3 h-3 rounded-full bg-cyan-500 ${turn === 'P2' ? 'animate-ping' : ''}`}></div>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <MechaImage 
            src={p2.mecha?.imageUrl || ""} 
            alt="P2" 
            containerClassName="flex-1 bg-gradient-to-t from-cyan-900/20 to-transparent mb-6 rounded-2xl border border-cyan-500/10"
            className="w-full h-full object-contain"
          />
          <h2 className="text-3xl font-orbitron font-black text-white mb-6 uppercase tracking-tighter italic border-b-2 border-cyan-500/50 pb-2 text-right">{p2.mecha?.name}</h2>
          <StatMonitor stats={p2Stats} color="cyan" player="P2" />
          <div className="mt-8 space-y-2 flex-1">
            {[0, 1, 2].map(i => (
              <div key={i} className={`h-24 rounded-lg border-2 flex items-center px-4 ${p2Picks[i] ? getTierStyles(p2Picks[i].tier) : 'border-slate-800 border-dashed opacity-30'}`}>
                {p2Picks[i] ? (
                  <div className="flex-1 text-right">
                    <div className="text-base font-black uppercase tracking-tight text-white">{p2Picks[i].name}</div>
                    <div className="text-[10px] opacity-60 italic">{p2Picks[i].description}</div>
                  </div>
                ) : <div className="w-full text-center text-[10px] text-slate-700">EMPTY_SLOT</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes loading {
          from { width: 0%; }
          to { width: 100%; }
        }
        .rotate-y-180 { transform: rotateY(180deg); }
        .backface-hidden { backface-visibility: hidden; }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>
    </div>
  );
};

export default DraftingBoard;
