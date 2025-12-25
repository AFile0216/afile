
export enum GameState {
  START = 'START',
  SELECT_MECHA_P1 = 'SELECT_MECHA_P1',
  SELECT_MECHA_P2 = 'SELECT_MECHA_P2',
  DRAFTING = 'DRAFTING', // Merged drafting state
  COMBAT = 'COMBAT',
  VICTORY = 'VICTORY'
}

export enum CardTier {
  T1 = 1,
  T2 = 2,
  T3 = 3
}

export interface Mecha {
  id: string;
  name: string;
  imageUrl: string;
  baseStats: {
    hp: number;
    en: number;
    at: number;
    ch: number;
    mv: number;
    weight: number;
  };
}

export interface Buff {
  id: string;
  name: string;
  tier: CardTier;
  description: string;
  effects: {
    hpBonus?: number;
    atBonus?: number;
    chBonus?: number;
    mvBonus?: number;
    dmgMod?: number; // 1.3 for +30%
    cdMod?: number;  // 0.7 for -30%
  };
}

export interface Player {
  id: 'P1' | 'P2';
  name: string;
  mecha?: Mecha;
  currentHp: number;
  maxHp: number;
  buffs: Buff[];
  totalWins: number;
}

export interface CombatLog {
  round: number;
  attacker: 'P1' | 'P2';
  damage: number;
  isCrit: boolean;
  message: string;
}
