
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Mecha, Buff, Player, CardTier, CombatLog } from './types';
import { MECHAS, BUFFS } from './constants';
import MechaCard from './components/MechaCard';
import DraftingBoard from './components/DraftingBoard';
import CombatArena from './components/CombatArena';
import VictoryScreen from './components/VictoryScreen';
import NeonButton from './components/UI/NeonButton';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [p1, setP1] = useState<Player>({ id: 'P1', name: '红方', currentHp: 0, maxHp: 0, buffs: [], totalWins: 0 });
  const [p2, setP2] = useState<Player>({ id: 'P2', name: '蓝方', currentHp: 0, maxHp: 0, buffs: [], totalWins: 0 });
  const [round, setRound] = useState(1);

  const LOGO_URL = "https://static-ssg-public-prod.seasungames.cn/-ref/p/zt/2025/03/21/pbm/website/251118170207/assets/img/mecha-logo-4b03e25f.png.webp";

  const startGame = () => {
    setGameState(GameState.SELECT_MECHA_P1);
    setP1(prev => ({ ...prev, buffs: [], totalWins: 0, currentHp: 0, maxHp: 0 }));
    setP2(prev => ({ ...prev, buffs: [], totalWins: 0, currentHp: 0, maxHp: 0 }));
    setRound(1);
  };

  const handleMechaSelect = (mecha: Mecha) => {
    if (gameState === GameState.SELECT_MECHA_P1) {
      setP1(prev => ({
        ...prev,
        mecha,
        maxHp: mecha.baseStats.hp,
        currentHp: mecha.baseStats.hp
      }));
      setGameState(GameState.SELECT_MECHA_P2);
    } else if (gameState === GameState.SELECT_MECHA_P2) {
      setP2(prev => ({
        ...prev,
        mecha,
        maxHp: mecha.baseStats.hp,
        currentHp: mecha.baseStats.hp
      }));
      setGameState(GameState.DRAFTING);
    }
  };

  const applyFinalBuffs = (p1Buffs: Buff[], p2Buffs: Buff[]) => {
    const calcStats = (player: Player, selectedBuffs: Buff[]) => {
      let hpInc = 0;
      selectedBuffs.forEach(b => {
        if (b.effects.hpBonus) hpInc += b.effects.hpBonus;
      });
      return {
        ...player,
        buffs: [...player.buffs, ...selectedBuffs],
        maxHp: player.maxHp + hpInc,
        currentHp: player.currentHp + hpInc
      };
    };

    setP1(prev => calcStats(prev, p1Buffs));
    setP2(prev => calcStats(prev, p2Buffs));
    setGameState(GameState.COMBAT);
  };

  const handleCombatComplete = (remainingP1Hp: number, remainingP2Hp: number) => {
    setP1(prev => ({ ...prev, currentHp: remainingP1Hp }));
    setP2(prev => ({ ...prev, currentHp: remainingP2Hp }));

    if (remainingP1Hp <= 0 || remainingP2Hp <= 0) {
      setGameState(GameState.VICTORY);
    } else {
      setRound(prev => prev + 1);
      setGameState(GameState.DRAFTING);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background Effect */}
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-950 via-[#0a0f1e] to-indigo-950"></div>
        {/* Futuristic Grid Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 blur-[120px] animate-pulse delay-700"></div>
      </div>

      <div className="w-full max-w-7xl z-10">
        {gameState === GameState.START && (
          <div className="text-center flex flex-col items-center">
            {/* New Game Logo */}
            <div className="relative mb-8 group animate-[slideIn_1s_ease-out]">
              <div className="absolute inset-0 bg-cyan-400/20 blur-3xl group-hover:bg-cyan-400/40 transition-all duration-700"></div>
              <img 
                src={LOGO_URL} 
                alt="MechaBreak II Logo" 
                className="w-96 md:w-[32rem] relative z-10 drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]"
              />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black font-orbitron mb-4 italic tracking-[0.2em] text-white opacity-90 drop-shadow-lg uppercase">
              MechaBreak <span className="text-cyan-400">II</span>
            </h1>
            
            <div className="flex items-center space-x-4 mb-12">
               <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-cyan-500"></div>
               <p className="text-sm font-orbitron text-cyan-300 tracking-[0.5em] uppercase whitespace-nowrap">
                // Tactical Dueling Protocol //
               </p>
               <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-cyan-500"></div>
            </div>

            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <NeonButton size="lg" onClick={startGame}>INITIALIZE SYSTEMS</NeonButton>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 opacity-40 font-orbitron text-[10px] tracking-widest text-slate-500">
               <div className="flex flex-col items-center">
                  <div className="mb-2">STATUS: STABLE</div>
                  <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-full animate-pulse"></div>
                  </div>
               </div>
               <div className="flex flex-col items-center border-x border-slate-800 px-8">
                  <div className="mb-2">REGION: NEON-TOKYO</div>
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-cyan-500 rounded-full"></div>
                    <div className="w-1 h-1 bg-cyan-500 rounded-full opacity-50"></div>
                    <div className="w-1 h-1 bg-cyan-500 rounded-full opacity-20"></div>
                  </div>
               </div>
               <div className="flex flex-col items-center">
                  <div className="mb-2">VER: 2.5.0-F</div>
                  <div className="animate-pulse text-cyan-600">ENCRYPTED</div>
               </div>
            </div>
          </div>
        )}

        {(gameState === GameState.SELECT_MECHA_P1 || gameState === GameState.SELECT_MECHA_P2) && (
          <div className="w-full flex flex-col items-center animate-[slideIn_0.5s_ease-out]">
            <div className={`mb-8 px-8 py-3 rounded-sm border-l-4 ${gameState === GameState.SELECT_MECHA_P1 ? 'border-rose-500 bg-rose-500/10' : 'border-cyan-500 bg-cyan-500/10'} backdrop-blur-md`}>
              <h2 className="text-2xl font-orbitron font-bold tracking-widest flex items-center">
                <span className="mr-4 w-2 h-2 bg-white animate-ping rounded-full"></span>
                {gameState === GameState.SELECT_MECHA_P1 ? 'P1 PILOT: ASSIGN CHASSIS' : 'P2 PILOT: ASSIGN CHASSIS'}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {MECHAS.map((mecha) => (
                <MechaCard key={mecha.id} mecha={mecha} onClick={() => handleMechaSelect(mecha)} />
              ))}
            </div>
          </div>
        )}

        {gameState === GameState.DRAFTING && (
          <DraftingBoard 
            p1={p1} 
            p2={p2} 
            onComplete={applyFinalBuffs} 
          />
        )}

        {gameState === GameState.COMBAT && (
          <CombatArena 
            p1={p1} 
            p2={p2} 
            roundNum={round}
            onComplete={handleCombatComplete} 
          />
        )}

        {gameState === GameState.VICTORY && (
          <VictoryScreen 
            winner={p1.currentHp > 0 ? p1 : p2} 
            onRestart={startGame} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
