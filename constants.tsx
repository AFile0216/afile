
import { Mecha, Buff, CardTier } from './types';

// 基于官网资源的机甲立绘 (Mecha BREAK Official Assets)
const OFFICIAL_BASE = "https://cdn-mks.seasungames.cn/mks/website/pc/static/images/mecha-list/mechas";

export const MECHAS: Mecha[] = [
  { id: '1', name: '鸣神', imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211404671-730556697.png`, baseStats: { hp: 1000, en: 100, at: 120, ch: 85, mv: 7, weight: 16.9 } },
  { 
    id: '2', 
    name: '矛隼', 
    // 已更新为用户提供的高清立绘
    imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211338821-1876145303.png`, 
    baseStats: { hp: 900, en: 120, at: 165, ch: 92, mv: 10, weight: 15.2 } 
  },
  { id: '3', name: '飞景', imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211436958-668475072.png`, baseStats: { hp: 1100, en: 110, at: 130, ch: 82, mv: 6, weight: 17.4 } },
  { id: '4', name: '诺恩', imageUrl: `https://static-ssg-public-prod.seasungames.cn/-ref/09bc5/p/m/2025/09/01/fab/251118195450/assets/img/mech-ARF-d099ea80.png.webp`, baseStats: { hp: 1200, en: 90, at: 110, ch: 88, mv: 5, weight: 18.4 } },
  { id: '5', name: '卢米纳尔', imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211413781-267168166.png`, baseStats: { hp: 1050, en: 100, at: 140, ch: 80, mv: 8, weight: 18.6 } },
  { id: '6', name: '黑豹', imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211453905-1230996965.png`, baseStats: { hp: 1150, en: 120, at: 125, ch: 85, mv: 7, weight: 19.6 } },
  { id: '7', name: '天袭者', imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211422792-1838614487.png`, baseStats: { hp: 1300, en: 90, at: 100, ch: 90, mv: 4, weight: 20.3 } },
  { id: '8', name: '比纳卡', imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211417044-1279027277.png`, baseStats: { hp: 1400, en: 80, at: 160, ch: 75, mv: 10, weight: 20.8 } },
  { id: '9', name: '飓风', imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211439516-738276662.png`, baseStats: { hp: 1250, en: 70, at: 145, ch: 82, mv: 8, weight: 21.0 } },
  { id: '10', name: '赤霄', imageUrl: `https://img2024.cnblogs.com/blog/3079649/202512/3079649-20251224211431153-2096164423.png`, baseStats: { hp: 1100, en: 130, at: 135, ch: 85, mv: 6, weight: 21.7 } }
];

export const BUFFS: Buff[] = [
  { id: 'b1', name: '火力过载', tier: CardTier.T3, description: '伤害+30%，系统能耗增加', effects: { dmgMod: 1.3 } },
  { id: 'b2', name: '轻装上阵', tier: CardTier.T3, description: '牺牲基础伤害以换取高额机动', effects: { dmgMod: 0.5, mvBonus: 3 } },
  { id: 'b3', name: '高能核心', tier: CardTier.T3, description: '结构稳定性大幅提升', effects: { hpBonus: 500 } },
  { id: 'b4', name: '量子干涉弹', tier: CardTier.T3, description: '寻找敌方装甲薄弱点进行暴击', effects: { chBonus: 15 } },
  { id: 'b5', name: '极限出力', tier: CardTier.T3, description: '全功率运转，额外33%伤害', effects: { dmgMod: 1.33 } },
  { id: 'b6', name: '纳米修复', tier: CardTier.T3, description: '战斗中持续修复损耗', effects: { hpBonus: 100 } },
  { id: 'b7', name: '反应装甲', tier: CardTier.T3, description: '防御性能极大强化', effects: { hpBonus: 300 } },
  { id: 'b8', name: '机魂觉醒', tier: CardTier.T3, description: '唤醒旧世代机甲灵魂', effects: { dmgMod: 2.0 } },
  { id: 'b9', name: '强化挂载', tier: CardTier.T2, description: '攻击伤害提升', effects: { atBonus: 30 } },
  { id: 'b10', name: '备用电池', tier: CardTier.T2, description: '续航能力增强', effects: { hpBonus: 200 } },
  { id: 'b11', name: '制导芯片', tier: CardTier.T2, description: '提高武器打击精度', effects: { chBonus: 10 } },
  { id: 'b12', name: '复合装甲', tier: CardTier.T2, description: '有效抵御常规冲击', effects: { hpBonus: 250 } },
  { id: 'b13', name: '液压杆升级', tier: CardTier.T1, description: '运动模组优化', effects: { mvBonus: 1 } },
  { id: 'b14', name: '钨芯穿甲弹', tier: CardTier.T1, description: '增加破甲能力', effects: { atBonus: 15 } },
  { id: 'b15', name: '钢板补强', tier: CardTier.T1, description: '基础耐久加固', effects: { hpBonus: 100 } },
  { id: 'b16', name: '传感器校准', tier: CardTier.T1, description: '微量提升暴击可能', effects: { chBonus: 5 } }
];
