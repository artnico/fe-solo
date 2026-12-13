/**
 * Phase 1 & Phase 2 マスターデータ定義
 * SPEC.md および DATA_MASTER.md に準拠
 */

export const STAT_KEYS = [
  'hp', 'mp', 'str', 'mag', 'skl', 'spd', 'lck', 'def', 'res', 'cha'
];

export const STAT_LABELS = {
  hp: 'HP',
  mp: 'MP',
  str: '力',
  mag: '魔力',
  skl: '技',
  spd: '速さ',
  lck: '幸運',
  def: '守備',
  res: '魔防',
  cha: '魅力'
};

// 8. 属性マスターデータ（基礎4属性 ＋ 複合6属性 ＋ 無属性）
export const ELEMENTS = {
  none: { id: 'none', name: '無', fullName: '無属性', tier: 0, color: '#9ca3af', strongAgainst: [], weakAgainst: [], status: null },
  fire: { id: 'fire', name: '火', fullName: '火属性', tier: 1, color: '#ef4444', strongAgainst: ['wind'], weakAgainst: ['water'], status: 'burn' },
  water: { id: 'water', name: '水', fullName: '水属性', tier: 1, color: '#3b82f6', strongAgainst: ['fire'], weakAgainst: ['earth'], status: 'wet' },
  earth: { id: 'earth', name: '土', fullName: '土属性', tier: 1, color: '#a16207', strongAgainst: ['water'], weakAgainst: ['wind'], status: 'heavy' },
  wind: { id: 'wind', name: '風', fullName: '風属性', tier: 1, color: '#22c55e', strongAgainst: ['earth'], weakAgainst: ['fire'], status: 'laceration' },
  thunder: { id: 'thunder', name: '雷', fullName: '雷属性', tier: 2, color: '#eab308', parents: ['water', 'wind'], strongAgainst: ['fire', 'earth'], weakAgainst: [], status: 'shock' },
  ice: { id: 'ice', name: '氷', fullName: '氷属性', tier: 2, color: '#38bdf8', parents: ['water', 'earth'], strongAgainst: ['fire', 'water'], weakAgainst: [], status: 'freeze' },
  lava: { id: 'lava', name: '熔', fullName: '熔属性', tier: 2, color: '#f97316', parents: ['fire', 'earth'], strongAgainst: ['wind', 'water'], weakAgainst: [], status: 'melt' },
  heatwave: { id: 'heatwave', name: '嵐', fullName: '嵐属性', tier: 2, color: '#e11d48', parents: ['fire', 'wind'], strongAgainst: ['wind', 'earth'], weakAgainst: [], status: 'blaze' },
  steam: { id: 'steam', name: '霧', fullName: '霧属性', tier: 2, color: '#cbd5e1', parents: ['fire', 'water'], strongAgainst: ['wind', 'fire'], weakAgainst: [], status: 'blind' },
  sandstorm: { id: 'sandstorm', name: '砂', fullName: '砂属性', tier: 2, color: '#d97706', parents: ['earth', 'wind'], strongAgainst: ['water', 'earth'], weakAgainst: [], status: 'knockback' }
};

export const ELEMENT_COMBINATIONS = {
  'water+wind': 'thunder',
  'wind+water': 'thunder',
  'water+earth': 'ice',
  'earth+water': 'ice',
  'fire+earth': 'lava',
  'earth+fire': 'lava',
  'fire+wind': 'heatwave',
  'wind+fire': 'heatwave',
  'fire+water': 'steam',
  'water+fire': 'steam',
  'earth+wind': 'sandstorm',
  'wind+earth': 'sandstorm'
};

export const STATUS_EFFECTS = {
  burn: { id: 'burn', name: '火傷', baseChance: 15, duration: 3 },
  laceration: { id: 'laceration', name: '裂傷', baseChance: 15, duration: 3 },
  heavy: { id: 'heavy', name: '鈍重', baseChance: 15, duration: 2 },
  wet: { id: 'wet', name: '湿潤', baseChance: 15, duration: 3 },
  shock: { id: 'shock', name: '感電', baseChance: 20, duration: 2, isDisable: true },
  freeze: { id: 'freeze', name: '凍結', baseChance: 20, duration: 1, isDisable: true },
  melt: { id: 'melt', name: '融解', baseChance: 20, duration: 3, stackable: true },
  blaze: { id: 'blaze', name: '猛火', baseChance: 20, duration: 3 },
  blind: { id: 'blind', name: '幻惑', baseChance: 20, duration: 2 },
  knockback: { id: 'knockback', name: '後退', baseChance: 20, duration: 2 }
};

// 2. 種族データ（6種）
export const RACES = {
  human: {
    id: 'human',
    name: '人間',
    description: 'すべてが平均的。魅力と幸運がやや高く扱いやすい万能型。',
    maxLevelBonus: 0,
    expMult: 0.85,
    reclassKeepRatio: 0.85,
    traitName: '順応の才能',
    traitDescription: '最終上限Lv.100 / 必要EXP -15% / 転生時基礎ステ85%〜引き継ぎ',
    levelMastery: {
      description: '10Lvごと: スキル発動+1% / ドロップ+2%',
      per10Lv: { skillChanceBonus: 1, dropRateBonus: 2 }
    },
    baseStats: { hp: 10, mp: 5, str: 6, mag: 5, skl: 6, spd: 6, lck: 7, def: 5, res: 5, cha: 8 },
    growthRates: { hp: 60, mp: 40, str: 45, mag: 40, skl: 45, spd: 45, lck: 50, def: 40, res: 40, cha: 55 },
    raceSkills: [
      { unlockLv: 25, name: '開拓者の勘', description: 'ドロップ率+12% / 命中+8% / 先制+5', effects: { dropRateBonus: 12, hitBonus: 8, initiativeBonus: 5 } },
      { unlockLv: 50, name: '適応力', description: 'スキル発動+10% / 追撃+8% / 味方HP50%以下で与ダメ+15%', effects: { skillChanceBonus: 10, followUpBonus: 8, humanAdapt: true } },
      { unlockLv: 100, name: '英雄の資質', description: '物攻・魔攻+18% / 会心+12% / 1戦1回HP1で耐える(不屈)', effects: { atkPct: 18, magPct: 18, critBonus: 12, guts: true } }
    ]
  },
  elf: {
    id: 'elf',
    name: 'エルフ',
    description: '魔力・技・速さに優れる。物理耐久（HP・守備）が低い。',
    maxLevelBonus: 30,
    expMult: 1.10,
    statusResistBonus: 20,
    traitName: '悠久の感性',
    traitDescription: '最終上限Lv.130 / 必要EXP +10% / 状態異常耐性+20%',
    levelMastery: {
      description: '10Lvごと: 魔貫+1.5% / 回避+1% / 魔攻+1.5%',
      per10Lv: { magPenBonus: 1.5, evaBonus: 1, magPct: 1.5 }
    },
    baseStats: { hp: 8, mp: 8, str: 4, mag: 8, skl: 8, spd: 8, lck: 5, def: 3, res: 7, cha: 7 },
    growthRates: { hp: 45, mp: 60, str: 30, mag: 60, skl: 60, spd: 55, lck: 40, def: 25, res: 55, cha: 50 },
    raceSkills: [
      { unlockLv: 25, name: '森の加護', description: '回避+10% / 命中+10% / 先制+8', effects: { evaBonus: 10, hitBonus: 10, initiativeBonus: 8 } },
      { unlockLv: 50, name: '精霊の詠唱', description: '魔攻+15% / 魔貫+12% / 毎ターンMP2回復', effects: { magPct: 15, magPenBonus: 12, elfMpRegen: 2 } },
      { unlockLv: 100, name: '悠久の叡智', description: '魔攻+22% / スキル発動+15% / 会心ダメ+25% / 30%でMP消費0', effects: { magPct: 22, skillChanceBonus: 15, critDmgBonus: 25, elfFreeCast: true } },
      { unlockLv: 130, name: '【極意】星詠みの神域', description: '魔攻+20% / 魔貫+18% / 毎戦初回被ダメ50%軽減', effects: { magPct: 20, magPenBonus: 18, firstHitHalf: true } }
    ]
  },
  dwarf: {
    id: 'dwarf',
    name: 'ドワーフ',
    description: 'HP・力・守備が極めて高い前衛向き。速さと魔力は苦手。',
    maxLevelBonus: 20,
    expMult: 1.05,
    equipStatMult: 1.15,
    traitName: '名匠の目利き',
    traitDescription: '最終上限Lv.120 / 必要EXP +5% / 装備中の武器・防具の基礎性能+15%',
    levelMastery: {
      description: '10Lvごと: 反撃+1.5% / 物防+2% / 物攻+1.5%',
      per10Lv: { counterBonus: 1.5, defPct: 2, atkPct: 1.5 }
    },
    baseStats: { hp: 13, mp: 3, str: 8, mag: 3, skl: 5, spd: 4, lck: 5, def: 8, res: 4, cha: 4 },
    growthRates: { hp: 75, mp: 25, str: 60, mag: 20, skl: 40, spd: 25, lck: 40, def: 60, res: 35, cha: 30 },
    raceSkills: [
      { unlockLv: 25, name: '鍛冶屋の魂', description: '物防+10 / 物攻+10% / 物理被ダメ-6%', effects: { defBonus: 10, atkPct: 10, physDmgRedBonus: 6 } },
      { unlockLv: 50, name: '岩の体躯', description: '物理被ダメ-12% / 最大HP+15% / ラウンド終了時HP5%回復', effects: { physDmgRedBonus: 12, hpPct: 15, dwarfRegenPct: 5 } },
      { unlockLv: 100, name: '不屈の巨匠', description: '物貫+18% / 反撃+20% / 物理被ダメ-12% / 1戦1回HP1で耐える(不屈)', effects: { physPenBonus: 18, counterBonus: 20, physDmgRedBonus: 12, guts: true } },
      { unlockLv: 120, name: '【極意】神鍛の境地', description: '物攻+15% / 全被ダメ-10% / 反撃ダメージ+35%', effects: { atkPct: 15, physDmgRedBonus: 10, magDmgRedBonus: 10, counterDmgPct: 35 } }
    ]
  },
  beastkin: {
    id: 'beastkin',
    name: '獣人',
    description: '速さ・力・幸運が高い物理アタッカー気質。魔防が低い。',
    maxLevelBonus: 0,
    expMult: 0.80,
    firstTurnDmgPct: 25,
    innateDropBonus: 10,
    traitName: '野性の早熟',
    traitDescription: '最終上限Lv.100 / 必要EXP -20% / 1ターン目与ダメ+25%・ドロップ+10%',
    levelMastery: {
      description: '10Lvごと: 追撃+2% / 会心ダメ+4%',
      per10Lv: { followUpBonus: 2, critDmgBonus: 4 }
    },
    baseStats: { hp: 11, mp: 4, str: 7, mag: 3, skl: 7, spd: 9, lck: 7, def: 5, res: 3, cha: 5 },
    growthRates: { hp: 65, mp: 30, str: 55, mag: 25, skl: 50, spd: 65, lck: 50, def: 35, res: 20, cha: 35 },
    raceSkills: [
      { unlockLv: 25, name: '野性の勘', description: '先制+12 / 回避+8% / 追撃+8%', effects: { initiativeBonus: 12, evaBonus: 8, followUpBonus: 8 } },
      { unlockLv: 50, name: '疾風連撃', description: '追撃+15% / 会心+10% / 敵撃破時に別敵へ追撃', effects: { followUpBonus: 15, critBonus: 10, beastCleave: true } },
      { unlockLv: 100, name: '獣王の咆哮', description: '物攻+22% / 会心ダメ+40% / 吸血+10% / HP50%以下で与ダメ+25%', effects: { atkPct: 22, critDmgBonus: 40, lifestealPct: 10, beastFrenzy: true } }
    ]
  },
  dragonkin: {
    id: 'dragonkin',
    name: '竜人',
    description: 'HP・力・守備・魔防が高い大器晩成型。速さは控えめ。',
    maxLevelBonus: 20,
    expMult: 1.35,
    statusResistBonus: 30,
    thresholdBonusTier: 1,
    traitName: '古竜の寿命',
    traitDescription: '最終上限Lv.120 / 必要EXP +35% / 状態異常耐性+30%・閾値ボーナス+1段階',
    levelMastery: {
      description: '10Lvごと: 最大HP+2.5% / 全被ダメ-1% / 物攻+1.5%',
      per10Lv: { hpPct: 2.5, physDmgRedBonus: 1, magDmgRedBonus: 1, atkPct: 1.5 }
    },
    baseStats: { hp: 14, mp: 5, str: 9, mag: 6, skl: 5, spd: 4, lck: 5, def: 8, res: 7, cha: 6 },
    growthRates: { hp: 80, mp: 35, str: 65, mag: 40, skl: 45, spd: 30, lck: 40, def: 60, res: 55, cha: 45 },
    raceSkills: [
      { unlockLv: 25, name: '竜鱗の守り', description: '物理・魔法被ダメ-8% / 最大HP+10%', effects: { physDmgRedBonus: 8, magDmgRedBonus: 8, hpPct: 10 } },
      { unlockLv: 50, name: '竜の血脈', description: '最大HP+18% / 物攻・魔攻+12% / ラウンド終了時HP6%回復', effects: { hpPct: 18, atkPct: 12, magPct: 12, dragonRegenPct: 6 } },
      { unlockLv: 100, name: '古竜の威厳', description: '物攻+24% / 全被ダメ-14% / ヘイト+15% / 攻撃時25%で竜炎ブレス追撃', effects: { atkPct: 24, physDmgRedBonus: 14, magDmgRedBonus: 14, hateBonus: 15, dragonBreath: true } },
      { unlockLv: 120, name: '【極意】古竜王覚醒', description: '物攻・魔攻+25% / 全被ダメ-12% / 味方全体の与ダメ+10%', effects: { atkPct: 25, magPct: 25, physDmgRedBonus: 12, magDmgRedBonus: 12, dragonPartyAuraPct: 10 } }
    ]
  },
  spirit: {
    id: 'spirit',
    name: '精霊族',
    description: 'MP・魔力・魔防・幸運が極めて高い魔法特化型。物理耐久は低い。',
    maxLevelBonus: 10,
    expMult: 1.15,
    familiarBonusMult: 1.5,
    traitName: '星霊の共鳴',
    traitDescription: '最終上限Lv.110 / 必要EXP +15% / 使い魔の戦闘＆成長率ボーナス1.5倍',
    levelMastery: {
      description: '10Lvごと: 回復量+3% / 最大MP+2% / 魔攻+1.5%',
      per10Lv: { healBonusPct: 3, mpPct: 2, magPct: 1.5 }
    },
    baseStats: { hp: 7, mp: 10, str: 3, mag: 10, skl: 7, spd: 7, lck: 8, def: 2, res: 9, cha: 8 },
    growthRates: { hp: 40, mp: 75, str: 20, mag: 70, skl: 55, spd: 55, lck: 60, def: 20, res: 65, cha: 60 },
    raceSkills: [
      { unlockLv: 25, name: '魔力の泉', description: '最大MP+18% / 魔法被ダメ-10% / 魔攻+10%', effects: { mpPct: 18, magDmgRedBonus: 10, magPct: 10 } },
      { unlockLv: 50, name: '星霊の祝福', description: '回復量+25% / 魔貫+15% / 毎ターンMP3回復＆味方小回復', effects: { healBonusPct: 25, magPenBonus: 15, spiritMpRegen: 3, spiritAllyHeal: true } },
      { unlockLv: 100, name: '原初の輝き', description: '魔攻+28% / スキル発動+18% / 回避+12% / ラウンド終了時味方全体HP3%回復', effects: { magPct: 28, skillChanceBonus: 18, evaBonus: 12, spiritAuraPct: 3 } },
      { unlockLv: 110, name: '【極意】永遠の星海', description: '魔攻+20% / 回復量+25% / ラウンド終了時味方全体MP+2回復', effects: { magPct: 20, healBonusPct: 25, spiritPartyMpRegen: 2 } }
    ]
  }
};

// 3. 性格データ（7種）
export const PERSONALITIES = {
  aggressive: {
    id: 'aggressive',
    name: '好戦的',
    aiDescription: 'HPが減っても防御せず攻撃スキルを優先。前衛に立つとヘイト微増。',
    growthMod: { str: 10, hp: 5, def: -5, res: -5 },
    hateBonus: 10
  },
  cautious: {
    id: 'cautious',
    name: '慎重',
    aiDescription: 'HP50%以下で防御または回復行動を優先。被弾リスクを避ける。',
    growthMod: { def: 10, res: 5, spd: -5, str: -5 },
    hateBonus: 0
  },
  cunning: {
    id: 'cunning',
    name: '狡猾',
    aiDescription: '最もHP割合が低い敵、または後衛の柔らかい敵を優先して狙う。',
    growthMod: { skl: 10, spd: 5, hp: -5, cha: -5 },
    hateBonus: 0
  },
  calm: {
    id: 'calm',
    name: '冷静',
    aiDescription: 'MPを温存しつつ、弱点属性やクリティカル期待値が高い相手を選ぶ。',
    growthMod: { mag: 10, skl: 5, lck: -5, hp: -5 },
    hateBonus: 0
  },
  noble: {
    id: 'noble',
    name: '高潔',
    aiDescription: '味方のHPが減っていると庇う・支援行動を優先。バフ効果微増。',
    growthMod: { cha: 10, lck: 5, skl: -5, mag: -5 },
    hateBonus: 5
  },
  stoic: {
    id: 'stoic',
    name: '求道者',
    aiDescription: '一撃の威力と技の冴えを追求する。防御より攻撃手数を優先。',
    growthMod: { skl: 10, str: 5, cha: -5, lck: -5 },
    hateBonus: 0
  },
  guardian: {
    id: 'guardian',
    name: '守護者',
    aiDescription: '前衛に立つと味方を守るため狙われ率が大きく上昇する。',
    growthMod: { hp: 10, def: 5, spd: -5, mag: -5 },
    hateBonus: 15
  }
};

// 4. 職業データ（Tier 1 〜 Tier 3 分岐ツリー）
export const CLASSES = {
  // ===== Tier 1 =====
  warrior: {
    id: 'warrior', name: '戦士', tier: 1, maxLevel: 10,
    allowedWeapons: ['sword', 'lance', 'axe'],
    allowedArmors: ['heavy_armor', 'light_armor'],
    passiveDescription: '自身の狙われ率(ヘイト)+15%。前衛での耐久に優れる。',
    passives: { hateBonus: 15 },
    statBonus: { hp: 4, mp: 0, str: 2, mag: 0, skl: 1, spd: 0, lck: 0, def: 3, res: 0, cha: 0 },
    growthMod: { hp: 25, mp: 0, str: 15, mag: -10, skl: 5, spd: 5, lck: 5, def: 20, res: 5, cha: 5 },
    nextClasses: ['light_warrior', 'heavy_tank']
  },
  swordsman: {
    id: 'swordsman', name: '剣士', tier: 1, maxLevel: 10,
    allowedWeapons: ['sword', 'katana'],
    allowedArmors: ['light_armor'],
    passiveDescription: 'クリティカル率+10%。技と速さが伸びる一撃・連撃の要。',
    passives: { critBonus: 10 },
    statBonus: { hp: 2, mp: 1, str: 2, mag: 0, skl: 3, spd: 3, lck: 1, def: 0, res: 0, cha: 1 },
    growthMod: { hp: 10, mp: 5, str: 15, mag: -5, skl: 25, spd: 20, lck: 10, def: 0, res: 0, cha: 5 },
    nextClasses: ['samurai', 'dual_blade']
  },
  mage: {
    id: 'mage', name: '魔法使い', tier: 1, maxLevel: 10,
    allowedWeapons: ['tome', 'staff'],
    allowedArmors: ['robe'],
    passiveDescription: '魔法攻撃の与ダメージ+15%。後衛からの火力・回復役。',
    passives: { magicDmgBonusPct: 15 },
    statBonus: { hp: 0, mp: 5, str: 0, mag: 4, skl: 1, spd: 1, lck: 0, def: 0, res: 3, cha: 1 },
    growthMod: { hp: -5, mp: 30, str: -15, mag: 30, skl: 10, spd: 5, lck: 5, def: -10, res: 20, cha: 10 },
    nextClasses: ['elementalist', 'sage']
  },
  archer: {
    id: 'archer', name: '弓使い', tier: 1, maxLevel: 10,
    allowedWeapons: ['bow'],
    allowedArmors: ['light_armor', 'robe'],
    passiveDescription: '後衛(3〜4番目)からの攻撃時、命中+15%・敵後衛を直接狙える。',
    passives: { backlineHitBonus: 15, snipeBackline: true },
    statBonus: { hp: 1, mp: 2, str: 1, mag: 0, skl: 4, spd: 2, lck: 1, def: 0, res: 1, cha: 1 },
    growthMod: { hp: 5, mp: 10, str: 10, mag: -5, skl: 30, spd: 15, lck: 10, def: 0, res: 5, cha: 10 },
    nextClasses: ['sniper', 'ranger']
  },
  thief: {
    id: 'thief', name: '盗賊', tier: 1, maxLevel: 10,
    allowedWeapons: ['dagger', 'bow'],
    allowedArmors: ['light_armor'],
    passiveDescription: '戦闘終了時のドロップ率+15%、先制行動補正。',
    passives: { dropRateBonus: 15, initiativeBonus: 10 },
    statBonus: { hp: 1, mp: 2, str: 1, mag: 0, skl: 2, spd: 4, lck: 3, def: 0, res: 0, cha: 2 },
    growthMod: { hp: 5, mp: 10, str: 5, mag: 0, skl: 15, spd: 30, lck: 25, def: -5, res: 0, cha: 15 },
    nextClasses: ['assassin', 'treasure_hunter']
  },
  cleric: {
    id: 'cleric', name: '僧侶', tier: 1, maxLevel: 10,
    allowedWeapons: ['staff'],
    allowedArmors: ['robe', 'light_armor'],
    passiveDescription: '回復量+20%、被魔法ダメージ軽減に優れる後衛の癒やし手。',
    passives: { healBonusPct: 20 },
    statBonus: { hp: 1, mp: 4, str: 0, mag: 3, skl: 1, spd: 1, lck: 1, def: 0, res: 3, cha: 2 },
    growthMod: { hp: 5, mp: 25, str: -5, mag: 25, skl: 10, spd: 5, lck: 10, def: 0, res: 25, cha: 20 },
    nextClasses: ['priest', 'battle_monk']
  },

  // ===== Tier 2 =====
  light_warrior: {
    id: 'light_warrior', name: '軽戦士', tier: 2, maxLevel: 20,
    allowedWeapons: ['sword', 'lance', 'dagger'],
    passiveDescription: '回避率+10%、ヘイト+10%。素早さで攻撃を捌く回避盾。',
    passives: { evaBonus: 10, hateBonus: 10 },
    promotionBonus: { hp: 2, spd: 3, skl: 2 },
    growthMod: { hp: 20, mp: 5, str: 15, mag: -10, skl: 15, spd: 25, lck: 10, def: 10, res: 5, cha: 5 },
    nextClasses: ['blade_dancer', 'rune_smith']
  },
  heavy_tank: {
    id: 'heavy_tank', name: '重戦車', tier: 2, maxLevel: 20,
    allowedWeapons: ['sword', 'lance', 'axe'],
    passiveDescription: 'ヘイト+25%、反撃率+15%。味方を守る鉄壁の防御反撃盾。',
    passives: { hateBonus: 25, counterBonus: 15 },
    promotionBonus: { hp: 4, def: 3, str: 2 },
    growthMod: { hp: 35, mp: 0, str: 20, mag: -10, skl: 5, spd: -5, lck: 5, def: 30, res: 10, cha: 5 },
    nextClasses: ['fortress_knight', 'dragon_knight', 'rune_smith']
  },
  samurai: {
    id: 'samurai', name: '侍', tier: 2, maxLevel: 20,
    allowedWeapons: ['katana', 'sword'],
    passiveDescription: '会心率+15%、会心ダメージ+20%。一撃必殺の剣豪。',
    passives: { critBonus: 15, critDmgBonus: 20 },
    promotionBonus: { str: 2, skl: 3, spd: 2 },
    growthMod: { hp: 15, mp: 5, str: 25, mag: -5, skl: 30, spd: 20, lck: 10, def: 5, res: 5, cha: 5 },
    nextClasses: ['sword_saint', 'dragon_knight']
  },
  dual_blade: {
    id: 'dual_blade', name: '双剣士', tier: 2, maxLevel: 20,
    allowedWeapons: ['sword', 'dagger'],
    passiveDescription: '追撃発生率+20%、会心率+8%。手数で圧倒する連撃手。',
    passives: { followUpBonus: 20, critBonus: 8 },
    promotionBonus: { spd: 3, str: 2, skl: 2 },
    growthMod: { hp: 10, mp: 5, str: 20, mag: -5, skl: 25, spd: 30, lck: 15, def: 0, res: 0, cha: 5 },
    nextClasses: ['tempest_blade']
  },
  elementalist: {
    id: 'elementalist', name: '元素術師', tier: 2, maxLevel: 20,
    allowedWeapons: ['tome'],
    passiveDescription: '魔法与ダメ+25%、魔法貫通+10%。破壊に特化した魔導師。',
    passives: { magicDmgBonusPct: 25, magPenBonus: 10 },
    promotionBonus: { mag: 3, mp: 2, skl: 2 },
    growthMod: { hp: 0, mp: 30, str: -15, mag: 35, skl: 15, spd: 10, lck: 5, def: -5, res: 20, cha: 10 },
    nextClasses: ['archmage', 'chrono_mage']
  },
  sage: {
    id: 'sage', name: '賢者', tier: 2, maxLevel: 20,
    allowedWeapons: ['tome', 'staff'],
    passiveDescription: '回復量+25%、魔法与ダメ+15%。攻防一体の支援魔導師。',
    passives: { healBonusPct: 25, magicDmgBonusPct: 15 },
    promotionBonus: { mag: 2, res: 3, cha: 2 },
    growthMod: { hp: 5, mp: 35, str: -15, mag: 30, skl: 10, spd: 10, lck: 10, def: 0, res: 25, cha: 20 },
    nextClasses: ['high_priest', 'chrono_mage']
  },
  sniper: {
    id: 'sniper', name: '狙撃手', tier: 2, maxLevel: 20,
    allowedWeapons: ['bow'],
    passiveDescription: '後衛命中+20%、会心+10%、敵後衛を直接狙える。',
    passives: { backlineHitBonus: 20, critBonus: 10, snipeBackline: true },
    promotionBonus: { skl: 3, str: 2, spd: 1 },
    growthMod: { hp: 5, mp: 10, str: 15, mag: -5, skl: 35, spd: 15, lck: 15, def: 0, res: 5, cha: 10 },
    nextClasses: ['deadeye']
  },
  ranger: {
    id: 'ranger', name: '遊撃手', tier: 2, maxLevel: 20,
    allowedWeapons: ['bow', 'dagger'],
    passiveDescription: '先制+10、ドロップ率+10%、後衛命中+15%。機動力に優れる。',
    passives: { initiativeBonus: 10, dropRateBonus: 10, backlineHitBonus: 15, snipeBackline: true },
    promotionBonus: { spd: 3, skl: 2, cha: 2 },
    growthMod: { hp: 10, mp: 15, str: 15, mag: 0, skl: 25, spd: 25, lck: 15, def: 5, res: 10, cha: 15 },
    nextClasses: ['phantom_strider']
  },
  assassin: {
    id: 'assassin', name: '暗殺者', tier: 2, maxLevel: 20,
    allowedWeapons: ['dagger', 'katana'],
    passiveDescription: '会心率+15%、回避+10%、先制+10。急所を突く影の刃。',
    passives: { critBonus: 15, evaBonus: 10, initiativeBonus: 10 },
    promotionBonus: { spd: 3, skl: 3, str: 1 },
    growthMod: { hp: 5, mp: 10, str: 15, mag: 0, skl: 25, spd: 35, lck: 20, def: -5, res: 5, cha: 5 },
    nextClasses: ['shadow_master']
  },
  treasure_hunter: {
    id: 'treasure_hunter', name: 'トレジャーハンター', tier: 2, maxLevel: 20,
    allowedWeapons: ['dagger', 'bow'],
    passiveDescription: 'ドロップ率+30%、先制+15。財宝を引き寄せる探索の専門家。',
    passives: { dropRateBonus: 30, initiativeBonus: 15 },
    promotionBonus: { lck: 4, spd: 2, cha: 2 },
    growthMod: { hp: 10, mp: 15, str: 10, mag: 0, skl: 20, spd: 30, lck: 35, def: 0, res: 5, cha: 20 },
    nextClasses: ['grand_seeker']
  },
  priest: {
    id: 'priest', name: '司祭', tier: 2, maxLevel: 20,
    allowedWeapons: ['staff'],
    allowedArmors: ['robe', 'light_armor'],
    passiveDescription: '回復量+35%、ヘイト-10%。純粋な癒やしに特化した神官。',
    passives: { healBonusPct: 35, hateBonus: -10 },
    promotionBonus: { mag: 3, mp: 3, res: 2 },
    growthMod: { hp: 5, mp: 35, str: -10, mag: 30, skl: 10, spd: 5, lck: 15, def: 0, res: 30, cha: 25 },
    nextClasses: ['bishop']
  },
  battle_monk: {
    id: 'battle_monk', name: 'バトルモンク', tier: 2, maxLevel: 20,
    allowedWeapons: ['staff', 'sword', 'dagger', 'lance'],
    allowedArmors: ['light_armor', 'robe'],
    passiveDescription: '反撃率+10%、回復量+15%。拳と杖を振るう前衛武闘僧。',
    passives: { counterBonus: 10, healBonusPct: 15 },
    promotionBonus: { hp: 3, str: 3, mag: 1 },
    growthMod: { hp: 25, mp: 15, str: 25, mag: 15, skl: 15, spd: 15, lck: 10, def: 15, res: 15, cha: 10 },
    nextClasses: ['templar']
  },

  // ===== Tier 3（転職の証が必要） =====
  blade_dancer: {
    id: 'blade_dancer', name: '剣舞士', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['sword', 'lance', 'dagger', 'katana'],
    passiveDescription: '回避+15%、追撃+15%、ヘイト+15%。舞うように敵を翻弄する。',
    passives: { evaBonus: 15, followUpBonus: 15, hateBonus: 15 },
    promotionBonus: { hp: 3, spd: 4, skl: 3 },
    growthMod: { hp: 25, mp: 10, str: 20, mag: 0, skl: 25, spd: 35, lck: 15, def: 10, res: 10, cha: 10 },
    nextClasses: ['tempest_dancer']
  },
  fortress_knight: {
    id: 'fortress_knight', name: '要塞騎士', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['sword', 'lance', 'axe'],
    passiveDescription: 'ヘイト+35%、反撃率+25%。あらゆる攻撃を跳ね返す城塞。',
    passives: { hateBonus: 35, counterBonus: 25 },
    promotionBonus: { hp: 6, def: 4, res: 2 },
    growthMod: { hp: 40, mp: 5, str: 25, mag: -5, skl: 10, spd: 0, lck: 10, def: 35, res: 15, cha: 10 },
    nextClasses: ['aegis_warden']
  },
  sword_saint: {
    id: 'sword_saint', name: '剣聖', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['katana', 'sword'],
    passiveDescription: '会心率+20%、会心ダメ+35%、物理貫通+10%。極致に達した剣技。',
    passives: { critBonus: 20, critDmgBonus: 35, physPenBonus: 10 },
    promotionBonus: { str: 3, skl: 4, spd: 3 },
    growthMod: { hp: 20, mp: 10, str: 30, mag: 0, skl: 35, spd: 25, lck: 15, def: 10, res: 10, cha: 10 },
    nextClasses: ['kensei_master']
  },
  tempest_blade: {
    id: 'tempest_blade', name: '疾風剣士', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['sword', 'dagger', 'katana'],
    passiveDescription: '追撃発生率+35%、先制+15、会心+12%。嵐の如き連続斬撃。',
    passives: { followUpBonus: 35, initiativeBonus: 15, critBonus: 12 },
    promotionBonus: { spd: 4, str: 3, skl: 3 },
    growthMod: { hp: 15, mp: 10, str: 25, mag: 0, skl: 30, spd: 35, lck: 20, def: 5, res: 5, cha: 10 },
    nextClasses: ['gale_sovereign']
  },
  archmage: {
    id: 'archmage', name: '大魔導士', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['tome', 'staff'],
    passiveDescription: '魔法与ダメ+35%、魔法貫通+20%。深淵の魔力を操る。',
    passives: { magicDmgBonusPct: 35, magPenBonus: 20 },
    promotionBonus: { mag: 5, mp: 4, skl: 2 },
    growthMod: { hp: 5, mp: 35, str: -10, mag: 40, skl: 20, spd: 15, lck: 10, def: 0, res: 25, cha: 15 },
    nextClasses: ['void_archmage']
  },
  high_priest: {
    id: 'high_priest', name: '大賢者', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['tome', 'staff'],
    passiveDescription: '回復量+40%、魔法与ダメ+25%。パーティの不沈を支える聖者。',
    passives: { healBonusPct: 40, magicDmgBonusPct: 25 },
    promotionBonus: { mag: 3, res: 4, cha: 3 },
    growthMod: { hp: 10, mp: 40, str: -10, mag: 35, skl: 15, spd: 15, lck: 15, def: 5, res: 30, cha: 25 },
    nextClasses: ['oracle']
  },
  deadeye: {
    id: 'deadeye', name: '魔弾の射手', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['bow'],
    passiveDescription: '後衛命中+25%、会心+15%、会心ダメ+25%、敵後衛直接狙い。',
    passives: { backlineHitBonus: 25, critBonus: 15, critDmgBonus: 25, snipeBackline: true },
    promotionBonus: { skl: 4, str: 3, spd: 2 },
    growthMod: { hp: 10, mp: 15, str: 20, mag: 0, skl: 40, spd: 20, lck: 20, def: 5, res: 10, cha: 10 },
    nextClasses: ['starfall_sniper']
  },
  phantom_strider: {
    id: 'phantom_strider', name: '幻影遊撃士', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['bow', 'dagger'],
    passiveDescription: '先制+20、回避+12%、ドロップ+15%、敵後衛直接狙い。',
    passives: { initiativeBonus: 20, evaBonus: 12, dropRateBonus: 15, backlineHitBonus: 20, snipeBackline: true },
    promotionBonus: { spd: 4, skl: 3, lck: 3 },
    growthMod: { hp: 15, mp: 15, str: 20, mag: 5, skl: 30, spd: 30, lck: 20, def: 10, res: 15, cha: 20 },
    nextClasses: ['mirage_lord']
  },
  shadow_master: {
    id: 'shadow_master', name: '影の達人', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['dagger', 'katana'],
    passiveDescription: '会心+20%、回避+15%、物理貫通+15%、先制+15。',
    passives: { critBonus: 20, evaBonus: 15, physPenBonus: 15, initiativeBonus: 15 },
    promotionBonus: { spd: 4, skl: 4, str: 2 },
    growthMod: { hp: 10, mp: 15, str: 20, mag: 0, skl: 30, spd: 40, lck: 25, def: 0, res: 10, cha: 10 },
    nextClasses: ['nightmare_blade']
  },
  grand_seeker: {
    id: 'grand_seeker', name: '大探索家', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['dagger', 'bow'],
    passiveDescription: 'ドロップ率+50%、先制+20。あらゆる秘宝を暴く伝説の探索者。',
    passives: { dropRateBonus: 50, initiativeBonus: 20 },
    promotionBonus: { lck: 5, spd: 3, cha: 3 },
    growthMod: { hp: 15, mp: 20, str: 15, mag: 5, skl: 25, spd: 35, lck: 40, def: 5, res: 10, cha: 25 },
    nextClasses: ['relic_monarch']
  },
  bishop: {
    id: 'bishop', name: '司教', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['staff'],
    allowedArmors: ['robe', 'light_armor'],
    passiveDescription: '回復量+50%、ヘイト-15%。神聖な祈りで仲間を癒やす高僧。',
    passives: { healBonusPct: 50, hateBonus: -15 },
    promotionBonus: { mag: 4, res: 4, cha: 3 },
    growthMod: { hp: 10, mp: 40, str: -10, mag: 35, skl: 15, spd: 10, lck: 15, def: 5, res: 35, cha: 30 },
    nextClasses: ['cardinal']
  },
  templar: {
    id: 'templar', name: 'テンプラー', tier: 3, maxLevel: 30, requiresCrest: true,
    allowedWeapons: ['staff', 'sword', 'lance', 'axe'],
    allowedArmors: ['heavy_armor', 'light_armor', 'robe'],
    passiveDescription: '反撃率+20%、被物理-10%、回復量+20%。聖なる闘気を纏う守護僧。',
    passives: { counterBonus: 20, physDmgRedBonus: 10, healBonusPct: 20 },
    promotionBonus: { hp: 4, str: 4, def: 3 },
    growthMod: { hp: 30, mp: 20, str: 30, mag: 20, skl: 20, spd: 15, lck: 10, def: 20, res: 20, cha: 15 },
    nextClasses: ['sacred_brawler']
  },

  // ===== Tier 4（転職の証が必要・上限Lv.40） =====
  tempest_dancer: {
    id: 'tempest_dancer', name: '嵐舞の騎士', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['sword', 'lance', 'dagger', 'katana'],
    passiveDescription: '回避+20%、追撃+25%、ヘイト+18%。嵐の如く舞う前衛。',
    passives: { evaBonus: 20, followUpBonus: 25, hateBonus: 18 },
    promotionBonus: { hp: 4, spd: 5, skl: 4 },
    growthMod: { hp: 30, mp: 10, str: 25, mag: 5, skl: 30, spd: 40, lck: 20, def: 15, res: 15, cha: 15 },
    nextClasses: ['celestial_blade']
  },
  aegis_warden: {
    id: 'aegis_warden', name: 'イージスの守護者', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['sword', 'lance', 'axe'],
    passiveDescription: 'ヘイト+45%、反撃率+35%。神盾の名を冠する不動の盾。',
    passives: { hateBonus: 45, counterBonus: 35 },
    promotionBonus: { hp: 8, def: 5, res: 4 },
    growthMod: { hp: 45, mp: 5, str: 30, mag: 0, skl: 15, spd: 5, lck: 10, def: 40, res: 20, cha: 15 },
    nextClasses: ['immortal_bastion']
  },
  kensei_master: {
    id: 'kensei_master', name: '無双剣聖', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['katana', 'sword'],
    passiveDescription: '会心率+25%、会心ダメ+50%、物理貫通+15%。',
    passives: { critBonus: 25, critDmgBonus: 50, physPenBonus: 15 },
    promotionBonus: { str: 4, skl: 5, spd: 4 },
    growthMod: { hp: 25, mp: 10, str: 35, mag: 0, skl: 40, spd: 30, lck: 20, def: 10, res: 10, cha: 15 },
    nextClasses: ['transcendent_blade']
  },
  gale_sovereign: {
    id: 'gale_sovereign', name: '疾風王', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['sword', 'dagger', 'katana'],
    passiveDescription: '追撃+45%、先制+20、会心+16%。',
    passives: { followUpBonus: 45, initiativeBonus: 20, critBonus: 16 },
    promotionBonus: { spd: 5, str: 4, skl: 4 },
    growthMod: { hp: 20, mp: 10, str: 30, mag: 0, skl: 35, spd: 40, lck: 25, def: 10, res: 10, cha: 15 },
    nextClasses: ['flash_incarnate']
  },
  void_archmage: {
    id: 'void_archmage', name: '虚空の大魔導', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['tome', 'staff'],
    passiveDescription: '魔法与ダメ+45%、魔法貫通+30%。虚空より魔力を引き出す。',
    passives: { magicDmgBonusPct: 45, magPenBonus: 30 },
    promotionBonus: { mag: 6, mp: 5, skl: 3 },
    growthMod: { hp: 10, mp: 40, str: -5, mag: 45, skl: 25, spd: 20, lck: 15, def: 5, res: 30, cha: 15 },
    nextClasses: ['astral_sovereign']
  },
  oracle: {
    id: 'oracle', name: '神託の大賢者', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['tome', 'staff'],
    passiveDescription: '回復量+55%、魔法与ダメ+35%。神託を授ける聖導者。',
    passives: { healBonusPct: 55, magicDmgBonusPct: 35 },
    promotionBonus: { mag: 4, res: 5, cha: 5 },
    growthMod: { hp: 15, mp: 45, str: -5, mag: 40, skl: 20, spd: 20, lck: 20, def: 10, res: 35, cha: 30 },
    nextClasses: ['seraphic_sage']
  },
  starfall_sniper: {
    id: 'starfall_sniper', name: '星落の狙撃王', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['bow'],
    passiveDescription: '後衛命中+30%、会心+20%、会心ダメ+35%、敵後衛直接狙い。',
    passives: { backlineHitBonus: 30, critBonus: 20, critDmgBonus: 35, snipeBackline: true },
    promotionBonus: { skl: 5, str: 4, spd: 3 },
    growthMod: { hp: 15, mp: 15, str: 25, mag: 0, skl: 45, spd: 25, lck: 25, def: 5, res: 15, cha: 15 },
    nextClasses: ['divine_archer']
  },
  mirage_lord: {
    id: 'mirage_lord', name: '蜃気楼の覇者', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['bow', 'dagger'],
    passiveDescription: '先制+25、回避+16%、ドロップ+20%、敵後衛直接狙い。',
    passives: { initiativeBonus: 25, evaBonus: 16, dropRateBonus: 20, backlineHitBonus: 25, snipeBackline: true },
    promotionBonus: { spd: 5, skl: 4, lck: 4 },
    growthMod: { hp: 20, mp: 20, str: 25, mag: 5, skl: 35, spd: 35, lck: 25, def: 10, res: 20, cha: 25 },
    nextClasses: ['horizon_walker']
  },
  nightmare_blade: {
    id: 'nightmare_blade', name: '夜魔の暗殺王', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['dagger', 'katana'],
    passiveDescription: '会心+25%、回避+20%、物理貫通+20%、先制+20。',
    passives: { critBonus: 25, evaBonus: 20, physPenBonus: 20, initiativeBonus: 20 },
    promotionBonus: { spd: 5, skl: 5, str: 3 },
    growthMod: { hp: 15, mp: 15, str: 25, mag: 0, skl: 35, spd: 45, lck: 30, def: 5, res: 15, cha: 15 },
    nextClasses: ['abyss_reaper']
  },
  relic_monarch: {
    id: 'relic_monarch', name: '秘宝王', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['dagger', 'bow'],
    passiveDescription: 'ドロップ率+75%、先制+25。世界すべての宝を統べる者。',
    passives: { dropRateBonus: 75, initiativeBonus: 25 },
    promotionBonus: { lck: 6, spd: 4, cha: 4 },
    growthMod: { hp: 20, mp: 20, str: 20, mag: 10, skl: 30, spd: 40, lck: 45, def: 10, res: 15, cha: 30 },
    nextClasses: ['mythic_explorer']
  },
  cardinal: {
    id: 'cardinal', name: '枢機卿', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['staff'],
    allowedArmors: ['robe', 'light_armor'],
    passiveDescription: '回復量+70%、被魔法-15%、ヘイト-20%。大聖堂を統べる最高位聖職者。',
    passives: { healBonusPct: 70, magDmgRedBonus: 15, hateBonus: -20 },
    promotionBonus: { mag: 5, res: 5, cha: 4 },
    growthMod: { hp: 15, mp: 45, str: -10, mag: 40, skl: 15, spd: 15, lck: 20, def: 10, res: 40, cha: 35 },
    nextClasses: ['saint']
  },
  sacred_brawler: {
    id: 'sacred_brawler', name: '聖拳士', tier: 4, maxLevel: 40, requiresCrest: true,
    allowedWeapons: ['staff', 'sword', 'lance', 'axe'],
    allowedArmors: ['heavy_armor', 'light_armor', 'robe'],
    passiveDescription: '反撃率+25%、追撃+15%、回復量+25%。邪を砕く聖なる拳。',
    passives: { counterBonus: 25, followUpBonus: 15, healBonusPct: 25 },
    promotionBonus: { hp: 5, str: 5, mag: 3, spd: 3 },
    growthMod: { hp: 35, mp: 25, str: 35, mag: 25, skl: 25, spd: 20, lck: 15, def: 25, res: 25, cha: 20 },
    nextClasses: ['enlightened_one']
  },

  // ===== Tier 5（英雄の証が必要・基本上限Lv.100・最終職） =====
  celestial_blade: {
    id: 'celestial_blade', name: '天舞の剣姫', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['sword', 'lance', 'dagger', 'katana'],
    passiveDescription: '回避+28%、追撃+35%、ヘイト+22%。天界の舞で敵を討つ。',
    passives: { evaBonus: 28, followUpBonus: 35, hateBonus: 22 },
    promotionBonus: { hp: 6, spd: 6, skl: 5, str: 4 },
    growthMod: { hp: 35, mp: 15, str: 30, mag: 10, skl: 35, spd: 45, lck: 25, def: 20, res: 20, cha: 20 },
    nextClasses: []
  },
  immortal_bastion: {
    id: 'immortal_bastion', name: '不滅の城塞', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['sword', 'lance', 'axe'],
    passiveDescription: 'ヘイト+55%、反撃率+45%。いかなる災厄も通さぬ究極の盾。',
    passives: { hateBonus: 55, counterBonus: 45 },
    promotionBonus: { hp: 10, def: 7, res: 6, str: 3 },
    growthMod: { hp: 50, mp: 10, str: 35, mag: 5, skl: 20, spd: 10, lck: 15, def: 45, res: 25, cha: 20 },
    nextClasses: []
  },
  transcendent_blade: {
    id: 'transcendent_blade', name: '剣神', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['katana', 'sword'],
    passiveDescription: '会心率+32%、会心ダメ+70%、物理貫通+25%。神域の剣。',
    passives: { critBonus: 32, critDmgBonus: 70, physPenBonus: 25 },
    promotionBonus: { str: 6, skl: 6, spd: 5 },
    growthMod: { hp: 30, mp: 15, str: 40, mag: 5, skl: 45, spd: 35, lck: 25, def: 15, res: 15, cha: 20 },
    nextClasses: []
  },
  flash_incarnate: {
    id: 'flash_incarnate', name: '閃光の化身', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['sword', 'dagger', 'katana'],
    passiveDescription: '追撃+60%、先制+30、会心+22%。光速の連撃。',
    passives: { followUpBonus: 60, initiativeBonus: 30, critBonus: 22 },
    promotionBonus: { spd: 7, str: 5, skl: 5 },
    growthMod: { hp: 25, mp: 15, str: 35, mag: 5, skl: 40, spd: 50, lck: 30, def: 15, res: 15, cha: 20 },
    nextClasses: []
  },
  astral_sovereign: {
    id: 'astral_sovereign', name: '星辰の支配者', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['tome', 'staff'],
    passiveDescription: '魔法与ダメ+60%、魔法貫通+40%。星々の魔力を統べる者。',
    passives: { magicDmgBonusPct: 60, magPenBonus: 40 },
    promotionBonus: { mag: 8, mp: 7, skl: 4 },
    growthMod: { hp: 15, mp: 45, str: 0, mag: 50, skl: 30, spd: 25, lck: 20, def: 10, res: 35, cha: 20 },
    nextClasses: []
  },
  seraphic_sage: {
    id: 'seraphic_sage', name: '聖天の賢神', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['tome', 'staff'],
    passiveDescription: '回復量+75%、魔法与ダメ+45%。奇跡を起こす至高の賢者。',
    passives: { healBonusPct: 75, magicDmgBonusPct: 45 },
    promotionBonus: { mag: 6, res: 7, cha: 6 },
    growthMod: { hp: 20, mp: 50, str: 0, mag: 45, skl: 25, spd: 25, lck: 25, def: 15, res: 40, cha: 35 },
    nextClasses: []
  },
  divine_archer: {
    id: 'divine_archer', name: '神弓の超越者', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['bow'],
    passiveDescription: '後衛命中+40%、会心+28%、会心ダメ+50%、敵後衛直接狙い。',
    passives: { backlineHitBonus: 40, critBonus: 28, critDmgBonus: 50, snipeBackline: true },
    promotionBonus: { skl: 7, str: 5, spd: 4 },
    growthMod: { hp: 20, mp: 20, str: 30, mag: 5, skl: 50, spd: 30, lck: 30, def: 10, res: 20, cha: 20 },
    nextClasses: []
  },
  horizon_walker: {
    id: 'horizon_walker', name: '地平の旅人', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['bow', 'dagger'],
    passiveDescription: '先制+35、回避+22%、ドロップ+30%、敵後衛直接狙い。',
    passives: { initiativeBonus: 35, evaBonus: 22, dropRateBonus: 30, backlineHitBonus: 30, snipeBackline: true },
    promotionBonus: { spd: 7, skl: 5, lck: 5 },
    growthMod: { hp: 25, mp: 25, str: 30, mag: 10, skl: 40, spd: 40, lck: 30, def: 15, res: 25, cha: 30 },
    nextClasses: []
  },
  abyss_reaper: {
    id: 'abyss_reaper', name: '深淵の死神', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['dagger', 'katana'],
    passiveDescription: '会心+32%、回避+26%、物理貫通+30%、先制+28。',
    passives: { critBonus: 32, evaBonus: 26, physPenBonus: 30, initiativeBonus: 28 },
    promotionBonus: { spd: 7, skl: 6, str: 5 },
    growthMod: { hp: 20, mp: 20, str: 30, mag: 5, skl: 40, spd: 50, lck: 35, def: 10, res: 20, cha: 20 },
    nextClasses: []
  },
  mythic_explorer: {
    id: 'mythic_explorer', name: '神話の探究者', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['dagger', 'bow'],
    passiveDescription: 'ドロップ率+100%、先制+35。神話の秘宝すら手中に収める。',
    passives: { dropRateBonus: 100, initiativeBonus: 35 },
    promotionBonus: { lck: 8, spd: 6, cha: 6 },
    growthMod: { hp: 25, mp: 25, str: 25, mag: 15, skl: 35, spd: 45, lck: 50, def: 15, res: 20, cha: 35 },
    nextClasses: []
  },
  saint: {
    id: 'saint', name: '聖者', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['staff'],
    allowedArmors: ['robe', 'light_armor'],
    passiveDescription: '回復量+100%、被魔法-20%、ヘイト-25%。神域の慈愛で仲間を守る。',
    passives: { healBonusPct: 100, magDmgRedBonus: 20, hateBonus: -25 },
    promotionBonus: { mag: 8, res: 7, cha: 6 },
    growthMod: { hp: 20, mp: 55, str: -5, mag: 50, skl: 20, spd: 20, lck: 25, def: 15, res: 50, cha: 45 },
    nextClasses: []
  },
  enlightened_one: {
    id: 'enlightened_one', name: '悟りし拳聖', tier: 5, maxLevel: 100, requiresHeroCrest: true,
    allowedWeapons: ['staff', 'sword', 'lance', 'axe'],
    allowedArmors: ['heavy_armor', 'light_armor', 'robe'],
    passiveDescription: '反撃率+35%、追撃+20%、物理貫通+15%、回復量+35%。心技体を極めた闘神僧。',
    passives: { counterBonus: 35, followUpBonus: 20, physPenBonus: 15, healBonusPct: 35 },
    promotionBonus: { hp: 8, str: 7, mag: 5, spd: 5 },
    growthMod: { hp: 40, mp: 30, str: 45, mag: 30, skl: 30, spd: 25, lck: 20, def: 30, res: 30, cha: 25 },
    nextClasses: []
  },

  // ===== 隠し職業（クエスト報酬で解放・基本上限Lv.100） =====
  dragon_knight: {
    id: 'dragon_knight', name: '竜騎士', tier: 3, maxLevel: 100, requiresCrest: true, hiddenUnlock: true,
    allowedWeapons: ['lance', 'sword', 'katana'],
    allowedArmors: ['heavy_armor', 'light_armor'],
    passiveDescription: '【隠し職】物理貫通+20%、追撃+20%、ヘイト+20%。古竜の力を宿す天空の槍使い。',
    passives: { physPenBonus: 20, followUpBonus: 20, hateBonus: 20 },
    promotionBonus: { hp: 5, str: 5, spd: 4, def: 3 },
    growthMod: { hp: 35, mp: 15, str: 35, mag: 10, skl: 25, spd: 25, lck: 15, def: 20, res: 15, cha: 20 },
    nextClasses: []
  },
  rune_smith: {
    id: 'rune_smith', name: 'ルーン鍛冶師', tier: 3, maxLevel: 100, requiresCrest: true, hiddenUnlock: true,
    allowedWeapons: ['axe', 'sword', 'lance'],
    allowedArmors: ['heavy_armor', 'light_armor'],
    passiveDescription: '【隠し職】被物理-15%、反撃率+20%、ドロップ率+20%。魔導ルーンを刻む剛腕の匠。',
    passives: { physDmgRedBonus: 15, counterBonus: 20, dropRateBonus: 20 },
    promotionBonus: { hp: 5, str: 4, def: 5, lck: 3 },
    growthMod: { hp: 35, mp: 15, str: 30, mag: 20, skl: 20, spd: 10, lck: 25, def: 30, res: 20, cha: 15 },
    nextClasses: []
  },
  chrono_mage: {
    id: 'chrono_mage', name: '時空魔導士', tier: 3, maxLevel: 100, requiresCrest: true, hiddenUnlock: true,
    allowedWeapons: ['tome', 'staff'],
    allowedArmors: ['robe', 'light_armor'],
    passiveDescription: '【隠し職】先制+20、魔法与ダメ+35%、魔法貫通+20%。時空を操る禁断の魔導師。',
    passives: { initiativeBonus: 20, magicDmgBonusPct: 35, magPenBonus: 20 },
    promotionBonus: { mp: 6, mag: 5, spd: 5 },
    growthMod: { hp: 10, mp: 45, str: -5, mag: 40, skl: 20, spd: 30, lck: 20, def: 5, res: 30, cha: 20 },
    nextClasses: []
  },
  valkyrie: {
    id: 'valkyrie', name: '戦乙女', tier: 4, maxLevel: 100, requiresCrest: true, hiddenUnlock: true,
    allowedWeapons: ['lance', 'sword', 'bow'],
    allowedArmors: ['heavy_armor', 'light_armor'],
    passiveDescription: '【隠し職】先制+25、与回復+30%、物理貫通+15%、会心+15%。戦場を駆ける天空の聖騎士。',
    passives: { initiativeBonus: 25, healBonusPct: 30, physPenBonus: 15, critBonus: 15 },
    promotionBonus: { hp: 6, str: 5, spd: 5, skl: 4 },
    growthMod: { hp: 35, mp: 20, str: 35, mag: 20, skl: 35, spd: 35, lck: 25, def: 25, res: 25, cha: 25 },
    nextClasses: []
  },
  necromancer: {
    id: 'necromancer', name: '死霊術師', tier: 4, maxLevel: 100, requiresCrest: true, hiddenUnlock: true,
    allowedWeapons: ['tome', 'staff', 'dagger'],
    allowedArmors: ['robe', 'light_armor'],
    passiveDescription: '【隠し職】魔法貫通+25%、スキル発動+12%、魔法与ダメ+20%。深淵の禁術を操る闇の賢者。',
    passives: { magPenBonus: 25, skillChanceBonus: 12, magicDmgBonusPct: 20 },
    promotionBonus: { mp: 8, mag: 7, res: 4, skl: 4 },
    growthMod: { hp: 15, mp: 50, str: 0, mag: 50, skl: 30, spd: 25, lck: 25, def: 15, res: 40, cha: 15 },
    nextClasses: []
  },
  shadow_monarch: {
    id: 'shadow_monarch', name: '影の君主', tier: 5, maxLevel: 100, requiresHeroCrest: true, hiddenUnlock: true,
    allowedWeapons: ['dagger', 'katana', 'sword'],
    allowedArmors: ['light_armor', 'robe'],
    passiveDescription: '【隠し職】回避+25%、追撃+25%、会心ダメ+45%、ドロップ+40%。影より出でて全てを刈り取る覇者。',
    passives: { evaBonus: 25, followUpBonus: 25, critDmgBonus: 45, dropRateBonus: 40 },
    promotionBonus: { str: 7, skl: 7, spd: 8, lck: 5 },
    growthMod: { hp: 30, mp: 25, str: 40, mag: 15, skl: 45, spd: 50, lck: 40, def: 20, res: 20, cha: 30 },
    nextClasses: []
  }
};

// クラスツリー構造（表示・職歴確認用）
export const CLASS_TREES = [
  {
    rootId: 'warrior',
    name: '戦士系',
    branches: [
      ['warrior', 'light_warrior', 'blade_dancer', 'tempest_dancer', 'celestial_blade'],
      ['warrior', 'heavy_tank', 'fortress_knight', 'aegis_warden', 'immortal_bastion']
    ]
  },
  {
    rootId: 'swordsman',
    name: '剣士系',
    branches: [
      ['swordsman', 'samurai', 'sword_saint', 'kensei_master', 'transcendent_blade'],
      ['swordsman', 'dual_blade', 'tempest_blade', 'gale_sovereign', 'flash_incarnate']
    ]
  },
  {
    rootId: 'mage',
    name: '魔法使い系',
    branches: [
      ['mage', 'elementalist', 'archmage', 'void_archmage', 'astral_sovereign'],
      ['mage', 'sage', 'high_priest', 'oracle', 'seraphic_sage']
    ]
  },
  {
    rootId: 'archer',
    name: '弓使い系',
    branches: [
      ['archer', 'sniper', 'deadeye', 'starfall_sniper', 'divine_archer'],
      ['archer', 'ranger', 'phantom_strider', 'mirage_lord', 'horizon_walker']
    ]
  },
  {
    rootId: 'thief',
    name: '盗賊系',
    branches: [
      ['thief', 'assassin', 'shadow_master', 'nightmare_blade', 'abyss_reaper'],
      ['thief', 'treasure_hunter', 'grand_seeker', 'relic_monarch', 'mythic_explorer']
    ]
  },
  {
    rootId: 'cleric',
    name: '僧侶系',
    branches: [
      ['cleric', 'priest', 'bishop', 'cardinal', 'saint'],
      ['cleric', 'battle_monk', 'templar', 'sacred_brawler', 'enlightened_one']
    ]
  }
];

// アクティブスキルマスター（戦闘中にMP消費＋基礎ステ依存確率で発動）
export const ACTIVE_SKILLS = {
  power_smash: {
    id: 'power_smash', name: 'パワースマッシュ', mpCost: 4,
    type: 'attack', power: 1.45, baseChance: 20, scaleStat: 'str', statFactor: 0.6,
    description: '力を込めた一撃で敵単体に1.45倍のダメージ。'
  },
  mirage_slash: {
    id: 'mirage_slash', name: 'ミラージュスラッシュ', mpCost: 6,
    type: 'attack', power: 1.65, baseChance: 22, scaleStat: 'spd', statFactor: 0.65,
    description: '残像を伴う連撃で敵単体に1.65倍のダメージ。'
  },
  shield_bash: {
    id: 'shield_bash', name: 'シールドバッシュ', mpCost: 5,
    type: 'attack', power: 1.45, bonusDefScale: 0.6, selfDefend: true,
    baseChance: 22, scaleStat: 'def', statFactor: 0.65,
    description: '守備力も上乗せした1.45倍打撃を与え、自身は防御態勢をとる。'
  },
  iaigiri: {
    id: 'iaigiri', name: '居合斬り', mpCost: 4,
    type: 'attack', power: 1.45, critBonus: 20, baseChance: 20, scaleStat: 'skl', statFactor: 0.6,
    description: '会心率+20%で敵単体に1.45倍の鋭い斬撃。'
  },
  hiken_issen: {
    id: 'hiken_issen', name: '秘剣・一閃', mpCost: 7,
    type: 'attack', power: 1.8, critBonus: 30, baseChance: 22, scaleStat: 'skl', statFactor: 0.65,
    description: '会心率+30%で敵単体に1.8倍の必殺剣を放つ。'
  },
  twin_tempest: {
    id: 'twin_tempest', name: '疾風双連撃', mpCost: 6,
    type: 'multi_attack', hits: 2, power: 0.95, baseChance: 22, scaleStat: 'spd', statFactor: 0.65,
    description: '敵単体に0.95倍の連続攻撃を2回叩き込む。'
  },
  magic_burst: {
    id: 'magic_burst', name: 'マジックバースト', mpCost: 5,
    type: 'attack', power: 1.5, forceMagic: true, baseChance: 20, scaleStat: 'mag', statFactor: 0.6,
    description: '魔力を凝縮し敵単体に1.5倍の魔法ダメージ。'
  },
  astral_tempest: {
    id: 'astral_tempest', name: 'アストラル・テンペスト', mpCost: 9,
    type: 'aoe_attack', power: 1.15, forceMagic: true, baseChance: 22, scaleStat: 'mag', statFactor: 0.65,
    description: '敵全体に1.15倍の強烈な魔法攻撃を放つ。'
  },
  starlight_rain: {
    id: 'starlight_rain', name: '星光の慈雨', mpCost: 8,
    type: 'aoe_heal', power: 0.95, baseChance: 24, scaleStat: 'mag', statFactor: 0.65,
    description: '味方全員のHPを魔攻0.95倍基準で回復する。'
  },
  precision_shot: {
    id: 'precision_shot', name: '精密射撃', mpCost: 4,
    type: 'attack', power: 1.4, hitBonus: 35, baseChance: 20, scaleStat: 'skl', statFactor: 0.6,
    description: '命中+35%で敵単体に1.4倍の正確な矢を放つ。'
  },
  piercing_shot: {
    id: 'piercing_shot', name: '魔弾・貫通射', mpCost: 7,
    type: 'attack', power: 1.7, penBonus: 30, baseChance: 22, scaleStat: 'skl', statFactor: 0.65,
    description: '防御貫通+30%で敵単体に1.7倍の貫通射撃。'
  },
  arrow_rain: {
    id: 'arrow_rain', name: 'レインアロー', mpCost: 8,
    type: 'aoe_attack', power: 1.0, baseChance: 22, scaleStat: 'spd', statFactor: 0.65,
    description: '空から矢の雨を降らせ、敵全体に1.0倍の範囲攻撃。'
  },
  vital_strike: {
    id: 'vital_strike', name: '急所突き', mpCost: 4,
    type: 'attack', power: 1.35, critBonus: 25, baseChance: 20, scaleStat: 'lck', statFactor: 0.6,
    description: '会心率+25%で敵の急所を突く1.35倍攻撃。'
  },
  shadow_bind: {
    id: 'shadow_bind', name: '影縫い・絶', mpCost: 7,
    type: 'attack', power: 1.75, critBonus: 30, baseChance: 22, scaleStat: 'spd', statFactor: 0.65,
    description: '影から音もなく急所を穿つ会心+30%・1.75倍の一撃。'
  },
  lucky_steal: {
    id: 'lucky_steal', name: 'ラッキースティール', mpCost: 5,
    type: 'drain_attack', power: 1.35, drainPct: 25, baseChance: 22, scaleStat: 'lck', statFactor: 0.65,
    description: '敵単体に1.35倍ダメージを与え、与ダメの25%HPを吸収。'
  },
  holy_heal: {
    id: 'holy_heal', name: 'ホーリーヒール', mpCost: 4,
    type: 'heal', power: 1.4, cleanseCount: 1, baseChance: 25, scaleStat: 'mag', statFactor: 0.65,
    description: '味方単体を魔攻1.4倍基準で回復し、状態異常を1つ浄化。'
  },
  area_heal: {
    id: 'area_heal', name: 'エリアヒール', mpCost: 7,
    type: 'aoe_heal', power: 1.0, baseChance: 25, scaleStat: 'mag', statFactor: 0.65,
    description: '神聖な光で味方全員を魔攻1.0倍基準で回復する。'
  },
  sacred_cure: {
    id: 'sacred_cure', name: 'セイクリッドキュア', mpCost: 10,
    type: 'aoe_heal', power: 1.2, cleanseAll: true, baseChance: 26, scaleStat: 'cha', statFactor: 0.65,
    description: '味方全員を大回復(1.2倍)し、すべての状態異常を解除する。'
  },
  haja_palm: {
    id: 'haja_palm', name: '破邪掌', mpCost: 5,
    type: 'drain_attack', power: 1.4, bonusMagScale: 0.5, drainPct: 30,
    baseChance: 22, scaleStat: 'str', statFactor: 0.6,
    description: '魔力も乗せた1.4倍の掌底で敵を打ち、与ダメの30%自身を回復。'
  },
  holy_fist: {
    id: 'holy_fist', name: '金剛聖拳', mpCost: 8,
    type: 'attack_and_ally_heal', power: 1.65, bonusMagScale: 0.5, healScale: 0.6,
    baseChance: 24, scaleStat: 'str', statFactor: 0.65,
    description: '1.65倍の聖拳を叩き込み、最も傷ついた味方1人を回復する。'
  },
  dragon_dive: {
    id: 'dragon_dive', name: 'ドラゴンダイブ', mpCost: 8,
    type: 'attack', power: 1.95, penBonus: 25, critBonus: 20,
    baseChance: 25, scaleStat: 'str', statFactor: 0.65,
    description: '蒼穹より急降下し、防御貫通+25%・会心+20%で1.95倍の一撃を放つ。'
  },
  rune_forge_strike: {
    id: 'rune_forge_strike', name: 'ルーンブレイク', mpCost: 7,
    type: 'attack', power: 1.65, bonusDefScale: 0.7, selfDefend: true,
    baseChance: 25, scaleStat: 'def', statFactor: 0.65,
    description: 'ルーンの槌で守備力を乗せた1.65倍撃を放ち、防御態勢をとる。'
  },
  chrono_meteor: {
    id: 'chrono_meteor', name: 'クロノ・メテオ', mpCost: 10,
    type: 'aoe_attack', power: 1.35, forceMagic: true, penBonus: 20,
    baseChance: 25, scaleStat: 'spd', statFactor: 0.65,
    description: '時空の彼方から隕石を呼び寄せ、敵全体に貫通+20%・1.35倍の魔法攻撃。'
  },
  valkyrie_charge: {
    id: 'valkyrie_charge', name: 'ヴァルキリーチャージ', mpCost: 8,
    type: 'attack_and_ally_heal', power: 1.75, healScale: 0.8, critBonus: 20,
    baseChance: 25, scaleStat: 'spd', statFactor: 0.65,
    description: '聖槍で1.75倍撃を放ちつつ、最も傷ついた味方を回復する。'
  },
  soul_harvest: {
    id: 'soul_harvest', name: 'ソウルハーベスト', mpCost: 9,
    type: 'aoe_attack', power: 1.35, forceMagic: true, drainPct: 30,
    baseChance: 25, scaleStat: 'mag', statFactor: 0.65,
    description: '敵全体に1.35倍の闇魔法を放ち、与ダメの30%を吸収する。'
  },
  shadow_execution: {
    id: 'shadow_execution', name: '影の処刑', mpCost: 9,
    type: 'multi_attack', hits: 3, power: 0.9, critBonus: 30,
    baseChance: 28, scaleStat: 'spd', statFactor: 0.7,
    description: '影より3連撃(各0.9倍・会心+30%)を叩き込む必殺奥義。'
  }
};

export function getClassActiveSkill(classId) {
  const map = {
    warrior: 'power_smash',
    light_warrior: 'mirage_slash', blade_dancer: 'mirage_slash', tempest_dancer: 'mirage_slash', celestial_blade: 'mirage_slash',
    heavy_tank: 'shield_bash', fortress_knight: 'shield_bash', aegis_warden: 'shield_bash', immortal_bastion: 'shield_bash',
    swordsman: 'iaigiri',
    samurai: 'hiken_issen', sword_saint: 'hiken_issen', kensei_master: 'hiken_issen', transcendent_blade: 'hiken_issen',
    dual_blade: 'twin_tempest', tempest_blade: 'twin_tempest', gale_sovereign: 'twin_tempest', flash_incarnate: 'twin_tempest',
    mage: 'magic_burst',
    elementalist: 'astral_tempest', archmage: 'astral_tempest', void_archmage: 'astral_tempest', astral_sovereign: 'astral_tempest',
    sage: 'starlight_rain', high_priest: 'starlight_rain', oracle: 'starlight_rain', seraphic_sage: 'starlight_rain',
    archer: 'precision_shot',
    sniper: 'piercing_shot', deadeye: 'piercing_shot', starfall_sniper: 'piercing_shot', divine_archer: 'piercing_shot',
    ranger: 'arrow_rain', phantom_strider: 'arrow_rain', mirage_lord: 'arrow_rain', horizon_walker: 'arrow_rain',
    thief: 'vital_strike',
    assassin: 'shadow_bind', shadow_master: 'shadow_bind', nightmare_blade: 'shadow_bind', abyss_reaper: 'shadow_bind',
    treasure_hunter: 'lucky_steal', grand_seeker: 'lucky_steal', relic_monarch: 'lucky_steal', mythic_explorer: 'lucky_steal',
    cleric: 'holy_heal',
    priest: 'area_heal',
    bishop: 'sacred_cure', cardinal: 'sacred_cure', saint: 'sacred_cure',
    battle_monk: 'haja_palm',
    templar: 'holy_fist', sacred_brawler: 'holy_fist', enlightened_one: 'holy_fist',
    dragon_knight: 'dragon_dive',
    rune_smith: 'rune_forge_strike',
    chrono_mage: 'chrono_meteor',
    valkyrie: 'valkyrie_charge',
    necromancer: 'soul_harvest',
    shadow_monarch: 'shadow_execution'
  };
  const skillId = map[classId];
  return skillId ? ACTIVE_SKILLS[skillId] : null;
}

// 武器種定義
export const WEAPON_TYPES = {
  sword: { id: 'sword', name: '剣', range: 'melee', damageType: 'physical' },
  katana: { id: 'katana', name: '刀', range: 'melee', damageType: 'physical' },
  lance: { id: 'lance', name: '槍', range: 'melee', damageType: 'physical' },
  axe: { id: 'axe', name: '斧', range: 'melee', damageType: 'physical' },
  dagger: { id: 'dagger', name: '短剣', range: 'melee', damageType: 'physical' },
  bow: { id: 'bow', name: '弓', range: 'ranged', damageType: 'physical' },
  tome: { id: 'tome', name: '魔道書', range: 'ranged', damageType: 'magical' },
  staff: { id: 'staff', name: '杖', range: 'ranged', damageType: 'magical', isHealing: true }
};

// 防具種別定義
export const ARMOR_TYPES = {
  heavy_armor: { id: 'heavy_armor', name: '重鎧' },
  light_armor: { id: 'light_armor', name: '軽装' },
  robe: { id: 'robe', name: 'ローブ' }
};

// アクセサリー種別定義
export const ACCESSORY_TYPES = {
  ring: { id: 'ring', name: '指輪' },
  amulet: { id: 'amulet', name: 'お守り' },
  bracelet: { id: 'bracelet', name: '腕輪' }
};

export function getAllowedArmors(classId) {
  const cls = CLASSES[classId];
  if (cls?.allowedArmors) return cls.allowedArmors;
  if (['heavy_tank', 'fortress_knight', 'aegis_warden', 'immortal_bastion'].includes(classId)) {
    return ['heavy_armor', 'light_armor'];
  }
  if (['elementalist', 'archmage', 'void_archmage', 'astral_sovereign'].includes(classId)) {
    return ['robe'];
  }
  if (['sage', 'high_priest', 'oracle', 'seraphic_sage', 'ranger', 'phantom_strider', 'mirage_lord', 'horizon_walker'].includes(classId)) {
    return ['light_armor', 'robe'];
  }
  return ['light_armor'];
}

// レアリティ定義
export const RARITIES = {
  common: { id: 'common', name: 'コモン', short: 'コ', statMult: 1.0, traitCount: 0, sellPrice: 25 },
  uncommon: { id: 'uncommon', name: 'アンコモン', short: 'ア', statMult: 1.15, traitCount: 1, sellPrice: 60 },
  rare: { id: 'rare', name: 'レア', short: 'レ', statMult: 1.3, traitCount: 2, sellPrice: 140 },
  epic: { id: 'epic', name: 'エピック', short: 'エ', statMult: 1.5, traitCount: 3, sellPrice: 320 },
  legendary: { id: 'legendary', name: '伝説', short: '伝', statMult: 1.75, traitCount: 4, sellPrice: 750 },
  mythic: { id: 'mythic', name: '神話', short: 'ミ', statMult: 2.05, traitCount: 5, sellPrice: 1800 }
};

// ランダムエンチャント武器特性マスター
export const WEAPON_TRAITS = {
  sharp: { id: 'sharp', prefix: '鋭利な', label: '[鋭利] 物理貫通+10%', physPen: 10 },
  arcane: { id: 'arcane', prefix: '魔導の', label: '[魔導] 魔法貫通+10%', magPen: 10 },
  vampire: { id: 'vampire', prefix: '吸血の', label: '[吸血] 与ダメの10%HP回復', lifestealPct: 10 },
  snipe: { id: 'snipe', prefix: '狙撃の', label: '[狙撃] 敵後衛を優先攻撃', snipeBackline: true },
  counter: { id: 'counter', prefix: '反撃の', label: '[反撃の構え] 反撃率+15%', counterBonus: 15 },
  greed: { id: 'greed', prefix: '強欲な', label: '[強欲] ドロップ率+10%', dropBonus: 10 },
  deadly: { id: 'deadly', prefix: '必殺の', label: '[必殺] 会心率+8%', critBonus: 8 },
  swift: { id: 'swift', prefix: '俊敏な', label: '[俊敏] 回避+5%/先制+5', evaBonus: 5, initiativeBonus: 5 },
  blessed: { id: 'blessed', prefix: '祝福の', label: '[祝福] 回復量+15%', healBonus: 15 },
  vital: { id: 'vital', prefix: '活力の', label: '[活力] HP+15', hpBonus: 15 },
  mana: { id: 'mana', prefix: '魔泉の', label: '[魔泉] MP+8', mpBonus: 8 },
  sturdy: { id: 'sturdy', prefix: '堅牢な', label: '[堅牢] 物防+4', defBonus: 4 },
  ward: { id: 'ward', prefix: '魔壁の', label: '[魔壁] 魔防+4', resBonus: 4 },
  executioner: { id: 'executioner', prefix: '処刑の', label: '[処刑] 会心ダメ+25%', critDmgBonus: 25 },
  titan: { id: 'titan', prefix: '巨神の', label: '[巨神] HP+25/物防+5', hpBonus: 25, defBonus: 5 },
  astral: { id: 'astral', prefix: '星辰の', label: '[星辰] 魔貫+15%/MP+10', magPen: 15, mpBonus: 10 },
  mirror: { id: 'mirror', prefix: '鏡盾の', label: '[鏡盾] 反撃+20%/魔防+4', counterBonus: 20, resBonus: 4 },
  elem_fire: { id: 'elem_fire', prefix: '灼熱の', label: '[火の加護] 火属性付与', element: 'fire' },
  elem_water: { id: 'elem_water', prefix: '清流の', label: '[水の加護] 水属性付与', element: 'water' },
  elem_earth: { id: 'elem_earth', prefix: '大地の', label: '[土の加護] 土属性付与', element: 'earth' },
  elem_wind: { id: 'elem_wind', prefix: '疾風の', label: '[風の加護] 風属性付与', element: 'wind' },
  elem_thunder: { id: 'elem_thunder', prefix: '雷霆の', label: '[雷の加護] 雷属性付与', element: 'thunder' },
  elem_ice: { id: 'elem_ice', prefix: '氷結の', label: '[氷の加護] 氷属性付与', element: 'ice' },
  fierce: { id: 'fierce', prefix: '猛攻の', label: '[猛攻] 物攻+6', atkBonus: 6 },
  wise: { id: 'wise', prefix: '叡智の', label: '[叡智] 魔攻+6', magBonus: 6 },
  accurate: { id: 'accurate', prefix: '必中の', label: '[必中] 命中+10%', hitBonus: 10 },
  relentless: { id: 'relentless', prefix: '連撃の', label: '[連撃] 追撃率+8%', followUpBonus: 8 },
  ironwall: { id: 'ironwall', prefix: '鉄壁の', label: '[鉄壁] 物理被ダメ-5%', physDmgRedBonus: 5 },
  aegis: { id: 'aegis', prefix: '聖盾の', label: '[聖盾] 魔法被ダメ-5%', magDmgRedBonus: 5 },
  inspired: { id: 'inspired', prefix: '霊感の', label: '[霊感] スキル発動+6%', skillChanceBonus: 6 },
  berserk: { id: 'berserk', prefix: '狂戦士の', label: '[狂戦士] 物攻+8/会心+5%', atkBonus: 8, critBonus: 5 },
  archmage: { id: 'archmage', prefix: '大魔導の', label: '[大魔導] 魔攻+8/MP+10', magBonus: 8, mpBonus: 10 },
  phantom: { id: 'phantom', prefix: '幻影の', label: '[幻影] 回避+8%/先制+8', evaBonus: 8, initiativeBonus: 8 },
  guardian: { id: 'guardian', prefix: '守護の', label: '[守護] 物防+4/魔防+4/HP+15', defBonus: 4, resBonus: 4, hpBonus: 15 }
};

// 防具テンプレートマスター
export const ARMORS = {
  iron_plate: { id: 'iron_plate', name: '鉄の胸当て', type: 'heavy_armor', hp: 12, mp: 0, def: 6, res: 2, eva: -2 },
  steel_armor: { id: 'steel_armor', name: '鋼の重鎧', type: 'heavy_armor', hp: 22, mp: 0, def: 10, res: 4, eva: -3 },
  dragon_mail: { id: 'dragon_mail', name: '竜鱗の重鎧', type: 'heavy_armor', hp: 38, mp: 4, def: 17, res: 10, eva: 0 },
  leather_vest: { id: 'leather_vest', name: '革の鎧', type: 'light_armor', hp: 8, mp: 0, def: 4, res: 3, eva: 3 },
  wind_jerkin: { id: 'wind_jerkin', name: '疾風の軽鎧', type: 'light_armor', hp: 14, mp: 2, def: 7, res: 5, eva: 7 },
  astral_coat: { id: 'astral_coat', name: '星辰の軽衣', type: 'light_armor', hp: 24, mp: 6, def: 12, res: 11, eva: 11 },
  apprentice_robe: { id: 'apprentice_robe', name: '見習いのローブ', type: 'robe', hp: 5, mp: 6, def: 2, res: 6, eva: 2 },
  sage_vestment: { id: 'sage_vestment', name: '賢者の法衣', type: 'robe', hp: 10, mp: 12, def: 4, res: 11, eva: 4 },
  seraph_robe: { id: 'seraph_robe', name: '熾天使の神衣', type: 'robe', hp: 18, mp: 22, def: 8, res: 19, eva: 8 },
  ancient_bark_mail: { id: 'ancient_bark_mail', name: '古樹の盾鎧', type: 'heavy_armor', hp: 28, mp: 2, def: 12, res: 8, eva: -1 },
  flame_scale_armor: { id: 'flame_scale_armor', name: '灼熱の竜鱗鎧', type: 'heavy_armor', hp: 45, mp: 6, def: 20, res: 14, eva: 1 },
  knight_plate: { id: 'knight_plate', name: '騎士のルーン鎧', type: 'heavy_armor', hp: 30, mp: 4, def: 14, res: 10, eva: 0 },
  void_aegis_armor: { id: 'void_aegis_armor', name: '虚無の聖鎧', type: 'heavy_armor', hp: 60, mp: 10, def: 26, res: 20, eva: 2 },
  origin_phantom_coat: { id: 'origin_phantom_coat', name: '原初の幻衣', type: 'light_armor', hp: 38, mp: 12, def: 18, res: 18, eva: 16 },
  eternal_oracle_robe: { id: 'eternal_oracle_robe', name: '永劫の法衣', type: 'robe', hp: 28, mp: 34, def: 12, res: 28, eva: 12 },
  slime_coat: { id: 'slime_coat', name: '粘液の軽鎧', type: 'light_armor', hp: 14, mp: 4, def: 6, res: 6, eva: 5 },
  kagura_robe: { id: 'kagura_robe', name: '白狼の神楽衣', type: 'robe', hp: 16, mp: 18, def: 6, res: 15, eva: 10 },
  cursed_knight_plate: { id: 'cursed_knight_plate', name: '黒騎士の呪鎧', type: 'heavy_armor', hp: 36, mp: 4, def: 16, res: 12, eva: -1 },
  leviathan_scale_coat: { id: 'leviathan_scale_coat', name: '竜宮の蒼鱗軽鎧', type: 'light_armor', hp: 32, mp: 10, def: 16, res: 16, eva: 14 },
  origin_god_plate: { id: 'origin_god_plate', name: '原初神の聖鎧', type: 'heavy_armor', hp: 78, mp: 16, def: 32, res: 26, eva: 4 },
  trial_valkyrie_armor: { id: 'trial_valkyrie_armor', name: '試練の聖戦鎧', type: 'heavy_armor', hp: 92, mp: 20, def: 38, res: 32, eva: 6 },
  heroic_astral_mantle: { id: 'heroic_astral_mantle', name: '極限の星天衣', type: 'light_armor', hp: 64, mp: 28, def: 28, res: 30, eva: 24 },
  star_devourer_plate: { id: 'star_devourer_plate', name: '星喰竜の覇王鎧', type: 'heavy_armor', hp: 125, mp: 26, def: 48, res: 40, eva: 6 },
  genesis_valkyrie_coat: { id: 'genesis_valkyrie_coat', name: '創世戦乙女の聖軽鎧', type: 'light_armor', hp: 86, mp: 36, def: 36, res: 38, eva: 28 },
  chronos_eternity_robe: { id: 'chronos_eternity_robe', name: '時空熾天使の神法衣', type: 'robe', hp: 72, mp: 60, def: 28, res: 50, eva: 20 }
};

// アクセサリーテンプレートマスター
export const ACCESSORIES = {
  power_ring: { id: 'power_ring', name: '力の指輪', type: 'ring', hp: 5, mp: 0, atk: 4, mag: 0, crit: 3, eva: 0 },
  crit_ring: { id: 'crit_ring', name: '必殺の指輪', type: 'ring', hp: 0, mp: 0, atk: 2, mag: 0, crit: 8, eva: 0 },
  magic_ring: { id: 'magic_ring', name: '魔力の指輪', type: 'ring', hp: 0, mp: 6, atk: 0, mag: 5, crit: 3, eva: 0 },
  lucky_amulet: { id: 'lucky_amulet', name: '幸運のお守り', type: 'amulet', hp: 8, mp: 4, def: 2, res: 4, dropBonus: 10 },
  ward_amulet: { id: 'ward_amulet', name: '魔除けの護符', type: 'amulet', hp: 10, mp: 6, def: 2, res: 7, dropBonus: 0 },
  swift_bracelet: { id: 'swift_bracelet', name: '俊敏の腕輪', type: 'bracelet', hp: 5, mp: 0, hit: 5, eva: 6, initiativeBonus: 5 },
  hero_bracelet: { id: 'hero_bracelet', name: '勇者の腕輪', type: 'bracelet', hp: 15, mp: 4, atk: 3, mag: 3, hit: 5, eva: 4 },
  eternal_crown: { id: 'eternal_crown', name: '永劫の王冠', type: 'amulet', hp: 28, mp: 14, atk: 6, mag: 6, def: 5, res: 8, dropBonus: 20 },
  slime_ring: { id: 'slime_ring', name: 'スライムゼリー環', type: 'ring', hp: 12, mp: 6, def: 2, res: 3, eva: 2 },
  boar_fang_charm: { id: 'boar_fang_charm', name: '猪牙の首飾り', type: 'amulet', hp: 10, mp: 0, atk: 5, mag: 0, crit: 4, eva: 0 },
  storm_feather_ring: { id: 'storm_feather_ring', name: '嵐羽の指輪', type: 'ring', hp: 8, mp: 4, atk: 5, mag: 5, eva: 10, initiativeBonus: 10 },
  astral_ring: { id: 'astral_ring', name: '星幽の指輪', type: 'ring', hp: 10, mp: 18, atk: 0, mag: 10, crit: 10, dropBonus: 15 },
  void_core_ring: { id: 'void_core_ring', name: '虚無核の指輪', type: 'ring', hp: 18, mp: 12, atk: 10, mag: 10, crit: 10, eva: 6 },
  origin_crest_amulet: { id: 'origin_crest_amulet', name: '原初神の護符', type: 'amulet', hp: 40, mp: 20, atk: 8, mag: 8, def: 8, res: 12, dropBonus: 25 },
  chronos_bracelet: { id: 'chronos_bracelet', name: '時空の腕輪', type: 'bracelet', hp: 22, mp: 14, atk: 7, mag: 7, hit: 10, eva: 10, initiativeBonus: 15 },
  crystal_slime_drop: { id: 'crystal_slime_drop', name: '結晶スライムの雫', type: 'amulet', hp: 8, mp: 10, atk: 0, mag: 5, def: 2, res: 6, dropBonus: 5 },
  war_drum_bracelet: { id: 'war_drum_bracelet', name: '戦鼓の腕輪', type: 'bracelet', hp: 10, mp: 0, atk: 6, mag: 0, hit: 6, crit: 5, initiativeBonus: 8 },
  crimson_reverse_scale: { id: 'crimson_reverse_scale', name: '紅蓮竜の逆鱗', type: 'amulet', hp: 22, mp: 8, atk: 8, mag: 8, crit: 8, def: 4, res: 4 },
  void_emperor_ring: { id: 'void_emperor_ring', name: '虚無王の刻印環', type: 'ring', hp: 24, mp: 16, atk: 11, mag: 11, crit: 12, eva: 8, dropBonus: 18 },
  astral_sea_bracelet: { id: 'astral_sea_bracelet', name: '星海神の腕輪', type: 'bracelet', hp: 34, mp: 20, atk: 12, mag: 12, hit: 14, crit: 12, eva: 12, initiativeBonus: 20 },
  heroic_sovereign_crest: { id: 'heroic_sovereign_crest', name: '英雄王の至宝環', type: 'ring', hp: 48, mp: 28, atk: 18, mag: 18, def: 12, res: 12, crit: 16, eva: 14, dropBonus: 30, initiativeBonus: 22 },
  eclipse_star_ring: { id: 'eclipse_star_ring', name: '蝕星の神環', type: 'ring', hp: 46, mp: 30, atk: 22, mag: 22, crit: 18, eva: 14, dropBonus: 25 },
  omega_genesis_crown: { id: 'omega_genesis_crown', name: '終焉創世の冠', type: 'amulet', hp: 72, mp: 42, atk: 26, mag: 26, def: 18, res: 20, crit: 16, eva: 16, dropBonus: 35, initiativeBonus: 28 }
};

// 武器テンプレートマスター
export const WEAPONS = {
  iron_sword: { id: 'iron_sword', name: '鉄の剣', type: 'sword', atk: 6, mag: 0, hit: 5, crit: 5 },
  bronze_lance: { id: 'bronze_lance', name: '青銅の槍', type: 'lance', atk: 7, mag: 0, hit: 0, crit: 0 },
  hand_axe: { id: 'hand_axe', name: '手斧', type: 'axe', atk: 9, mag: 0, hit: -5, crit: 5 },
  bamboo_katana: { id: 'bamboo_katana', name: '打刀', type: 'katana', atk: 6, mag: 0, hit: 5, crit: 12 },
  short_bow: { id: 'short_bow', name: 'ショートボウ', type: 'bow', atk: 6, mag: 0, hit: 10, crit: 5 },
  fire_tome: { id: 'fire_tome', name: 'ファイアーの書', type: 'tome', element: 'fire', atk: 0, mag: 7, hit: 5, crit: 5 },
  water_tome: { id: 'water_tome', name: 'ウォータの書', type: 'tome', element: 'water', atk: 0, mag: 7, hit: 5, crit: 5 },
  wind_tome: { id: 'wind_tome', name: 'ウィンドの書', type: 'tome', element: 'wind', atk: 0, mag: 7, hit: 5, crit: 5 },
  heal_staff: { id: 'heal_staff', name: '癒しの杖', type: 'staff', atk: 2, mag: 6, hit: 10, crit: 0 },
  iron_dagger: { id: 'iron_dagger', name: '鉄の短剣', type: 'dagger', atk: 4, mag: 0, hit: 10, crit: 10 },

  // 中〜上位武器テンプレート（敵固有ドロップ）
  steel_sword: { id: 'steel_sword', name: '鋼の長剣', type: 'sword', atk: 11, mag: 0, hit: 5, crit: 8 },
  knight_lance: { id: 'knight_lance', name: '騎士の槍', type: 'lance', atk: 13, mag: 0, hit: 5, crit: 5 },
  battle_axe: { id: 'battle_axe', name: '戦斧', type: 'axe', atk: 16, mag: 0, hit: -5, crit: 10 },
  thunder_katana: { id: 'thunder_katana', name: '名刀・雷切', type: 'katana', element: 'thunder', atk: 13, mag: 0, hit: 10, crit: 18 },
  hunter_bow: { id: 'hunter_bow', name: '狩人の長弓', type: 'bow', atk: 11, mag: 0, hit: 15, crit: 10 },
  silver_dagger: { id: 'silver_dagger', name: '銀の短剣', type: 'dagger', atk: 9, mag: 0, hit: 15, crit: 15 },
  arcane_tome: { id: 'arcane_tome', name: '秘術の魔道書', type: 'tome', element: 'water', atk: 0, mag: 13, hit: 10, crit: 8 },
  saint_staff: { id: 'saint_staff', name: '聖女の杖', type: 'staff', atk: 3, mag: 12, hit: 15, crit: 5 },

  // ダンジョン限定・高Tier武器テンプレート（Phase 3〜4）
  goblin_slayer_blade: { id: 'goblin_slayer_blade', name: '妖魔殺しの剛剣', type: 'sword', element: 'fire', atk: 17, mag: 0, hit: 10, crit: 12 },
  soul_reaper_scythe: { id: 'soul_reaper_scythe', name: '魂刈りの大鎌', type: 'lance', element: 'wind', atk: 20, mag: 5, hit: 10, crit: 15 },
  abyssal_grimoire: { id: 'abyssal_grimoire', name: '深淵の魔導書', type: 'tome', element: 'ice', atk: 0, mag: 21, hit: 15, crit: 12 },
  dragon_slayer: { id: 'dragon_slayer', name: '竜殺しの大剣', type: 'sword', element: 'lava', atk: 27, mag: 0, hit: 12, crit: 15 },
  celestial_bow: { id: 'celestial_bow', name: '天穹の聖弓', type: 'bow', element: 'wind', atk: 24, mag: 0, hit: 22, crit: 18 },
  genesis_staff: { id: 'genesis_staff', name: '創世の聖杖', type: 'staff', element: 'water', atk: 5, mag: 26, hit: 20, crit: 10 },

  // モンスター固有レアドロップ武器
  stinger_rapier: { id: 'stinger_rapier', name: '蜂針の細剣', type: 'sword', element: 'wind', atk: 9, mag: 0, hit: 12, crit: 12 },
  sprite_wand: { id: 'sprite_wand', name: '森精の魔杖', type: 'staff', element: 'wind', atk: 2, mag: 14, hit: 15, crit: 8 },
  wolf_claw_dagger: { id: 'wolf_claw_dagger', name: '人狼の爪牙', type: 'dagger', element: 'wind', atk: 12, mag: 0, hit: 14, crit: 18 },
  colossus_axe: { id: 'colossus_axe', name: '巨像の重斧', type: 'axe', element: 'earth', atk: 22, mag: 0, hit: -5, crit: 12 },
  lament_grimoire: { id: 'lament_grimoire', name: '嘆きの氷書', type: 'tome', element: 'ice', atk: 0, mag: 18, hit: 12, crit: 10 },
  seraph_blade: { id: 'seraph_blade', name: '熾天使の聖剣', type: 'sword', element: 'thunder', atk: 30, mag: 12, hit: 15, crit: 18 },
  mithril_sword: { id: 'mithril_sword', name: 'ミスリルソード', type: 'sword', atk: 16, mag: 4, hit: 12, crit: 12 },

  // エンドコンテンツ武器テンプレート
  void_breaker: { id: 'void_breaker', name: '虚無を断つ聖剣', type: 'sword', element: 'thunder', atk: 38, mag: 14, hit: 18, crit: 20 },
  origin_lance: { id: 'origin_lance', name: '原初の神槍', type: 'lance', element: 'wind', atk: 36, mag: 0, hit: 16, crit: 18 },
  chaos_axe: { id: 'chaos_axe', name: '混沌の戦斧', type: 'axe', element: 'fire', atk: 44, mag: 0, hit: 5, crit: 20 },
  astral_katana: { id: 'astral_katana', name: '妖刀・星斬', type: 'katana', element: 'ice', atk: 35, mag: 8, hit: 20, crit: 26 },
  chronos_dagger: { id: 'chronos_dagger', name: '時空の双短剣', type: 'dagger', element: 'wind', atk: 31, mag: 0, hit: 25, crit: 25 },
  apocalypse_tome: { id: 'apocalypse_tome', name: '終焉の魔導書', type: 'tome', element: 'ice', atk: 0, mag: 38, hit: 20, crit: 16 },
  origin_staff: { id: 'origin_staff', name: '原初の聖杖', type: 'staff', element: 'water', atk: 8, mag: 36, hit: 25, crit: 14 },

  // ダンジョン固有レアドロップ武器テンプレート
  goblin_crusher_axe: { id: 'goblin_crusher_axe', name: '蛮族の砕岩斧', type: 'axe', element: 'earth', atk: 19, mag: 0, hit: -2, crit: 12 },
  tengu_wind_katana: { id: 'tengu_wind_katana', name: '天狗の風切刀', type: 'katana', element: 'wind', atk: 17, mag: 4, hit: 14, crit: 22 },
  dullahan_ice_lance: { id: 'dullahan_ice_lance', name: '首無騎士の氷槍', type: 'lance', element: 'ice', atk: 24, mag: 6, hit: 12, crit: 14 },
  crimson_inferno_staff: { id: 'crimson_inferno_staff', name: '紅蓮の業火杖', type: 'staff', element: 'fire', atk: 6, mag: 24, hit: 18, crit: 12 },
  leviathan_tome: { id: 'leviathan_tome', name: '海神の蒼魔導書', type: 'tome', element: 'water', atk: 0, mag: 32, hit: 18, crit: 14 },
  dimension_bow: { id: 'dimension_bow', name: '次元穿ちの魔弓', type: 'bow', element: 'thunder', atk: 34, mag: 8, hit: 28, crit: 24 },
  genesis_judgement_blade: { id: 'genesis_judgement_blade', name: '創世の断罪剣', type: 'sword', element: 'thunder', atk: 46, mag: 18, hit: 22, crit: 24 },
  trial_excalibur: { id: 'trial_excalibur', name: '試練の聖剣カリバーン', type: 'sword', element: 'thunder', atk: 52, mag: 22, hit: 24, crit: 28 },
  heroic_eternal_grimoire: { id: 'heroic_eternal_grimoire', name: '極限の星界聖典', type: 'tome', element: 'ice', atk: 0, mag: 54, hit: 26, crit: 22 },
  eclipse_halberd: { id: 'eclipse_halberd', name: '蝕月の神槍', type: 'lance', element: 'ice', atk: 58, mag: 12, hit: 22, crit: 24 },
  nebula_codex: { id: 'nebula_codex', name: '星雲の禁書', type: 'tome', element: 'thunder', atk: 0, mag: 62, hit: 26, crit: 24 },
  star_eater_greataxe: { id: 'star_eater_greataxe', name: '星喰いの覇斧', type: 'axe', element: 'lava', atk: 68, mag: 0, hit: 14, crit: 26 },
  chronos_divine_staff: { id: 'chronos_divine_staff', name: '時空神の聖杖', type: 'staff', element: 'storm', atk: 12, mag: 64, hit: 30, crit: 20 },
  genesis_kagura_katana: { id: 'genesis_kagura_katana', name: '神刀・創世天翔', type: 'katana', element: 'thunder', atk: 60, mag: 16, hit: 28, crit: 34 },
  omega_eternity_blade: { id: 'omega_eternity_blade', name: '終焉の創世剣オメガ', type: 'sword', element: 'heatwave', atk: 66, mag: 28, hit: 28, crit: 30 },
  abyssal_star_bow: { id: 'abyssal_star_bow', name: '無限星海の神弓', type: 'bow', element: 'storm', atk: 60, mag: 16, hit: 34, crit: 30 },
  infinity_twin_daggers: { id: 'infinity_twin_daggers', name: '無限廻廊の双神剣', type: 'dagger', element: 'ice', atk: 55, mag: 12, hit: 34, crit: 34 }
};

// 特殊アイテム（転職の証など）
export const ITEMS = {
  class_crest: {
    id: 'class_crest',
    name: '転職の証',
    description: 'Tier 3〜4 へのクラスチェンジに必要な神秘の紋章。'
  },
  hero_crest: {
    id: 'hero_crest',
    name: '英雄の証',
    description: '最終職（Tier 5）へのクラスチェンジに必要な伝説の紋章。'
  }
};

// モンスター定義（敵固有ドロップテーブル付き）
export const MONSTERS = {
  slime: {
    id: 'slime', name: 'スライム', element: 'water',
    level: 1, exp: 12, gold: 12,
    stats: { hp: 12, mp: 2, str: 7, mag: 3, skl: 5, spd: 5, lck: 3, def: 5, res: 4, cha: 1 },
    weaponType: 'dagger', atk: 5, mag: 0,
    drops: [
      { kind: 'weapon', id: 'iron_dagger', rate: 0.14 },
      { kind: 'weapon', id: 'water_tome', rate: 0.06 },
      { kind: 'weapon', id: 'heal_staff', rate: 0.06 },
      { kind: 'armor', id: 'leather_vest', rate: 0.08 },
      { kind: 'accessory', id: 'slime_ring', rate: 0.025, rarityBonus: 0.4 }
    ]
  },
  hornet: {
    id: 'hornet', name: 'ジャイアントホーネット', element: 'wind',
    level: 2, exp: 16, gold: 16,
    stats: { hp: 11, mp: 2, str: 9, mag: 2, skl: 10, spd: 11, lck: 5, def: 4, res: 3, cha: 1 },
    weaponType: 'dagger', atk: 7, mag: 0,
    drops: [
      { kind: 'weapon', id: 'iron_dagger', rate: 0.12 },
      { kind: 'weapon', id: 'stinger_rapier', rate: 0.03, rarityBonus: 0.45 }
    ]
  },
  wild_boar: {
    id: 'wild_boar', name: '暴れ猪', element: 'earth',
    level: 3, exp: 20, gold: 22,
    stats: { hp: 19, mp: 0, str: 12, mag: 1, skl: 6, spd: 6, lck: 4, def: 7, res: 3, cha: 1 },
    weaponType: 'axe', atk: 8, mag: 0,
    drops: [
      { kind: 'weapon', id: 'hand_axe', rate: 0.12 },
      { kind: 'accessory', id: 'boar_fang_charm', rate: 0.03, rarityBonus: 0.45 }
    ]
  },
  goblin: {
    id: 'goblin', name: 'ゴブリン', element: 'earth',
    level: 2, exp: 17, gold: 18,
    stats: { hp: 15, mp: 2, str: 10, mag: 2, skl: 7, spd: 7, lck: 4, def: 6, res: 3, cha: 1 },
    weaponType: 'sword', atk: 7, mag: 0,
    drops: [
      { kind: 'weapon', id: 'iron_sword', rate: 0.15 },
      { kind: 'weapon', id: 'steel_sword', rate: 0.06 },
      { kind: 'armor', id: 'iron_plate', rate: 0.08 },
      { kind: 'accessory', id: 'power_ring', rate: 0.05 }
    ]
  },
  goblin_archer: {
    id: 'goblin_archer', name: 'ゴブリン弓兵', element: 'wind',
    level: 2, exp: 18, gold: 20,
    stats: { hp: 12, mp: 3, str: 9, mag: 2, skl: 9, spd: 8, lck: 5, def: 4, res: 4, cha: 1 },
    weaponType: 'bow', atk: 7, mag: 0,
    drops: [
      { kind: 'weapon', id: 'short_bow', rate: 0.14 },
      { kind: 'weapon', id: 'wind_tome', rate: 0.05 },
      { kind: 'weapon', id: 'hunter_bow', rate: 0.05 },
      { kind: 'accessory', id: 'swift_bracelet', rate: 0.05 }
    ]
  },
  wolf: {
    id: 'wolf', name: '人狼の斥候', element: 'wind',
    level: 8, exp: 42, gold: 45,
    stats: { hp: 36, mp: 4, str: 22, mag: 4, skl: 16, spd: 19, lck: 8, def: 13, res: 10, cha: 3 },
    weaponType: 'dagger', atk: 16, mag: 0,
    drops: [
      { kind: 'weapon', id: 'silver_dagger', rate: 0.08 },
      { kind: 'weapon', id: 'thunder_katana', rate: 0.04 },
      { kind: 'armor', id: 'wind_jerkin', rate: 0.08 },
      { kind: 'accessory', id: 'crit_ring', rate: 0.05 },
      { kind: 'weapon', id: 'wolf_claw_dagger', rate: 0.03, rarityBonus: 0.5 }
    ]
  },
  treant: {
    id: 'treant', name: '古樹のトレント', element: 'earth', statusResist: 15,
    level: 9, exp: 52, gold: 55,
    stats: { hp: 48, mp: 6, str: 20, mag: 8, skl: 12, spd: 8, lck: 5, def: 18, res: 12, cha: 3 },
    weaponType: 'axe', atk: 15, mag: 0,
    drops: [
      { kind: 'weapon', id: 'battle_axe', rate: 0.06 },
      { kind: 'armor', id: 'ancient_bark_mail', rate: 0.03, rarityBonus: 0.5 }
    ]
  },
  forest_sprite: {
    id: 'forest_sprite', name: '森の精霊', element: 'wind',
    level: 9, exp: 48, gold: 52,
    stats: { hp: 28, mp: 18, str: 6, mag: 23, skl: 16, spd: 18, lck: 10, def: 9, res: 17, cha: 6 },
    weaponType: 'staff', atk: 0, mag: 16,
    drops: [
      { kind: 'weapon', id: 'wind_tome', rate: 0.08 },
      { kind: 'weapon', id: 'sprite_wand', rate: 0.03, rarityBonus: 0.5 }
    ]
  },
  dark_mage: {
    id: 'dark_mage', name: '闇の術師', element: 'fire',
    level: 10, exp: 55, gold: 60,
    stats: { hp: 32, mp: 18, str: 8, mag: 25, skl: 15, spd: 14, lck: 7, def: 11, res: 18, cha: 4 },
    weaponType: 'tome', atk: 0, mag: 18,
    drops: [
      { kind: 'weapon', id: 'arcane_tome', rate: 0.09 },
      { kind: 'weapon', id: 'saint_staff', rate: 0.05 },
      { kind: 'armor', id: 'sage_vestment', rate: 0.07 },
      { kind: 'accessory', id: 'magic_ring', rate: 0.06 },
      { kind: 'item', id: 'class_crest', rate: 0.015 }
    ]
  },
  orc_warrior: {
    id: 'orc_warrior', name: 'オーク戦士', element: 'earth',
    level: 15, exp: 95, gold: 100,
    stats: { hp: 68, mp: 6, str: 36, mag: 4, skl: 16, spd: 12, lck: 6, def: 26, res: 14, cha: 4 },
    weaponType: 'axe', atk: 25, mag: 0,
    drops: [
      { kind: 'weapon', id: 'battle_axe', rate: 0.09 },
      { kind: 'weapon', id: 'knight_lance', rate: 0.07 },
      { kind: 'armor', id: 'steel_armor', rate: 0.09 },
      { kind: 'accessory', id: 'lucky_amulet', rate: 0.05 },
      { kind: 'item', id: 'class_crest', rate: 0.02 }
    ]
  },
  ruin_guardian: {
    id: 'ruin_guardian', name: '遺跡の守護者', element: 'earth', statusResist: 25,
    level: 20, exp: 145, gold: 160,
    stats: { hp: 96, mp: 10, str: 44, mag: 14, skl: 22, spd: 16, lck: 10, def: 34, res: 24, cha: 5 },
    weaponType: 'lance', atk: 30, mag: 0,
    drops: [
      { kind: 'weapon', id: 'knight_lance', rate: 0.14 },
      { kind: 'weapon', id: 'thunder_katana', rate: 0.10 },
      { kind: 'accessory', id: 'hero_bracelet', rate: 0.08 },
      { kind: 'item', id: 'class_crest', rate: 0.04 }
    ]
  },
  stone_golem: {
    id: 'stone_golem', name: 'ストーンゴーレム', element: 'earth', statusResist: 30,
    level: 18, exp: 130, gold: 145,
    stats: { hp: 105, mp: 0, str: 42, mag: 2, skl: 15, spd: 8, lck: 6, def: 38, res: 16, cha: 2 },
    weaponType: 'axe', atk: 28, mag: 0,
    drops: [
      { kind: 'armor', id: 'steel_armor', rate: 0.10 },
      { kind: 'weapon', id: 'colossus_axe', rate: 0.03, rarityBonus: 0.5 },
      { kind: 'item', id: 'class_crest', rate: 0.03 }
    ]
  },
  banshee: {
    id: 'banshee', name: '嘆きのバンシー', element: 'ice', statusResist: 20,
    level: 17, exp: 120, gold: 135,
    stats: { hp: 58, mp: 26, str: 10, mag: 40, skl: 21, spd: 20, lck: 10, def: 18, res: 30, cha: 6 },
    weaponType: 'tome', atk: 0, mag: 28,
    drops: [
      { kind: 'armor', id: 'sage_vestment', rate: 0.10 },
      { kind: 'weapon', id: 'lament_grimoire', rate: 0.03, rarityBonus: 0.5 },
      { kind: 'item', id: 'class_crest', rate: 0.03 }
    ]
  },
  goblin_king: {
    id: 'goblin_king', name: 'ゴブリンキング', element: 'fire', statusResist: 30, isBoss: true,
    level: 12, exp: 130, gold: 240,
    stats: { hp: 90, mp: 8, str: 22, mag: 6, skl: 15, spd: 13, lck: 8, def: 21, res: 15, cha: 6 },
    weaponType: 'axe', atk: 16, mag: 0,
    drops: [
      { kind: 'weapon', id: 'goblin_slayer_blade', rate: 0.35 },
      { kind: 'item', id: 'class_crest', rate: 0.08 }
    ]
  },
  skeleton_knight: {
    id: 'skeleton_knight', name: '骸骨騎士', element: 'none',
    level: 17, exp: 115, gold: 125,
    stats: { hp: 72, mp: 6, str: 38, mag: 4, skl: 20, spd: 17, lck: 7, def: 30, res: 18, cha: 4 },
    weaponType: 'sword', atk: 27, mag: 0,
    drops: [
      { kind: 'weapon', id: 'steel_sword', rate: 0.15 },
      { kind: 'item', id: 'class_crest', rate: 0.03 }
    ]
  },
  lich_lord: {
    id: 'lich_lord', name: 'リッチロード', element: 'ice', statusResist: 45, isBoss: true,
    level: 24, exp: 300, gold: 520,
    stats: { hp: 180, mp: 40, str: 16, mag: 54, skl: 26, spd: 21, lck: 14, def: 32, res: 42, cha: 10 },
    weaponType: 'tome', atk: 0, mag: 38,
    drops: [
      { kind: 'weapon', id: 'abyssal_grimoire', rate: 0.35 },
      { kind: 'weapon', id: 'soul_reaper_scythe', rate: 0.30 },
      { kind: 'item', id: 'class_crest', rate: 0.15 }
    ]
  },
  wyvern: {
    id: 'wyvern', name: 'ワイバーン', element: 'wind',
    level: 26, exp: 230, gold: 260,
    stats: { hp: 125, mp: 10, str: 55, mag: 12, skl: 28, spd: 30, lck: 14, def: 36, res: 28, cha: 8 },
    weaponType: 'lance', atk: 38, mag: 0,
    drops: [
      { kind: 'armor', id: 'astral_coat', rate: 0.12 },
      { kind: 'weapon', id: 'thunder_katana', rate: 0.10 },
      { kind: 'item', id: 'class_crest', rate: 0.04 }
    ]
  },
  dragon_knight: {
    id: 'dragon_knight', name: '竜騎士', element: 'fire', statusResist: 20,
    level: 30, exp: 310, gold: 340,
    stats: { hp: 160, mp: 16, str: 66, mag: 18, skl: 32, spd: 26, lck: 16, def: 46, res: 34, cha: 10 },
    weaponType: 'lance', atk: 44, mag: 0,
    drops: [
      { kind: 'armor', id: 'dragon_mail', rate: 0.12 },
      { kind: 'weapon', id: 'dragon_slayer', rate: 0.08 },
      { kind: 'item', id: 'class_crest', rate: 0.05 },
      { kind: 'item', id: 'hero_crest', rate: 0.015 }
    ]
  },
  flame_drake: {
    id: 'flame_drake', name: 'フレイムドレイク', element: 'fire', statusResist: 20,
    level: 28, exp: 270, gold: 300,
    stats: { hp: 145, mp: 14, str: 62, mag: 24, skl: 28, spd: 24, lck: 14, def: 42, res: 32, cha: 8 },
    weaponType: 'sword', atk: 42, mag: 0,
    drops: [
      { kind: 'armor', id: 'flame_scale_armor', rate: 0.03, rarityBonus: 0.55 },
      { kind: 'item', id: 'class_crest', rate: 0.04 }
    ]
  },
  storm_harpy: {
    id: 'storm_harpy', name: 'ストームハルピュイア', element: 'thunder',
    level: 27, exp: 250, gold: 280,
    stats: { hp: 110, mp: 18, str: 48, mag: 34, skl: 32, spd: 36, lck: 16, def: 30, res: 30, cha: 10 },
    weaponType: 'bow', atk: 36, mag: 0,
    drops: [
      { kind: 'weapon', id: 'hunter_bow', rate: 0.12 },
      { kind: 'accessory', id: 'storm_feather_ring', rate: 0.03, rarityBonus: 0.55 }
    ]
  },
  seraph_knight: {
    id: 'seraph_knight', name: '星界の熾天使', element: 'thunder', statusResist: 40,
    level: 40, exp: 520, gold: 600,
    stats: { hp: 245, mp: 36, str: 86, mag: 76, skl: 42, spd: 38, lck: 22, def: 58, res: 58, cha: 18 },
    weaponType: 'sword', atk: 58, mag: 0,
    drops: [
      { kind: 'weapon', id: 'seraph_blade', rate: 0.025, rarityBonus: 0.6 },
      { kind: 'armor', id: 'seraph_robe', rate: 0.12 },
      { kind: 'item', id: 'hero_crest', rate: 0.035 }
    ]
  },
  void_warlock: {
    id: 'void_warlock', name: '虚無の魔導師', element: 'ice', statusResist: 35,
    level: 39, exp: 500, gold: 580,
    stats: { hp: 205, mp: 48, str: 32, mag: 88, skl: 40, spd: 34, lck: 20, def: 46, res: 64, cha: 14 },
    weaponType: 'tome', atk: 0, mag: 60,
    drops: [
      { kind: 'accessory', id: 'astral_ring', rate: 0.025, rarityBonus: 0.6 },
      { kind: 'weapon', id: 'genesis_staff', rate: 0.10 },
      { kind: 'item', id: 'hero_crest', rate: 0.03 }
    ]
  },

  // ===== インスタンスダンジョン専用モンスター＆ボス =====
  acid_slime: {
    id: 'acid_slime', name: 'アシッドスライム', element: 'water',
    level: 4, exp: 26, gold: 28,
    stats: { hp: 20, mp: 4, str: 11, mag: 6, skl: 8, spd: 7, lck: 5, def: 9, res: 8, cha: 2 },
    weaponType: 'dagger', atk: 8, mag: 0,
    drops: [
      { kind: 'weapon', id: 'water_tome', rate: 0.10 },
      { kind: 'accessory', id: 'slime_ring', rate: 0.05, rarityBonus: 0.4 }
    ]
  },
  king_slime: {
    id: 'king_slime', name: 'キングスライム', element: 'water', statusResist: 20, isBoss: true,
    level: 7, exp: 75, gold: 140,
    stats: { hp: 65, mp: 10, str: 16, mag: 10, skl: 11, spd: 9, lck: 8, def: 14, res: 14, cha: 5 },
    weaponType: 'sword', atk: 12, mag: 0,
    drops: [
      { kind: 'weapon', id: 'steel_sword', rate: 0.30 },
      { kind: 'weapon', id: 'heal_staff', rate: 0.25 },
      { kind: 'accessory', id: 'slime_ring', rate: 0.15, rarityBonus: 0.5 }
    ]
  },
  goblin_shaman: {
    id: 'goblin_shaman', name: 'ゴブリンシャーマン', element: 'fire',
    level: 7, exp: 40, gold: 45,
    stats: { hp: 26, mp: 16, str: 6, mag: 18, skl: 12, spd: 11, lck: 6, def: 8, res: 14, cha: 4 },
    weaponType: 'tome', atk: 0, mag: 14,
    drops: [
      { kind: 'weapon', id: 'fire_tome', rate: 0.14 },
      { kind: 'armor', id: 'apprentice_robe', rate: 0.12 }
    ]
  },
  cursed_fox: {
    id: 'cursed_fox', name: '妖狐の化身', element: 'wind',
    level: 12, exp: 70, gold: 80,
    stats: { hp: 44, mp: 22, str: 14, mag: 30, skl: 20, spd: 24, lck: 12, def: 14, res: 22, cha: 8 },
    weaponType: 'tome', atk: 0, mag: 22,
    drops: [
      { kind: 'weapon', id: 'arcane_tome', rate: 0.12 },
      { kind: 'accessory', id: 'swift_bracelet', rate: 0.08, rarityBonus: 0.4 }
    ]
  },
  ancient_spirit_guardian: {
    id: 'ancient_spirit_guardian', name: '古社の白狼神', element: 'wind', statusResist: 35, isBoss: true,
    level: 16, exp: 185, gold: 320,
    stats: { hp: 120, mp: 24, str: 34, mag: 28, skl: 24, spd: 26, lck: 14, def: 22, res: 24, cha: 10 },
    weaponType: 'katana', atk: 24, mag: 0,
    drops: [
      { kind: 'weapon', id: 'thunder_katana', rate: 0.30, rarityBonus: 0.4 },
      { kind: 'weapon', id: 'saint_staff', rate: 0.25 },
      { kind: 'item', id: 'class_crest', rate: 0.10 }
    ]
  },
  wraith: {
    id: 'wraith', name: '深淵のレイス', element: 'ice', statusResist: 25,
    level: 19, exp: 135, gold: 150,
    stats: { hp: 66, mp: 30, str: 12, mag: 44, skl: 24, spd: 23, lck: 12, def: 20, res: 34, cha: 6 },
    weaponType: 'tome', atk: 0, mag: 32,
    drops: [
      { kind: 'weapon', id: 'lament_grimoire', rate: 0.06, rarityBonus: 0.5 },
      { kind: 'item', id: 'class_crest', rate: 0.035 }
    ]
  },
  crimson_hatchling: {
    id: 'crimson_hatchling', name: '紅蓮の幼竜', element: 'fire',
    level: 26, exp: 220, gold: 245,
    stats: { hp: 118, mp: 14, str: 52, mag: 22, skl: 24, spd: 22, lck: 12, def: 34, res: 26, cha: 8 },
    weaponType: 'sword', atk: 36, mag: 0,
    drops: [
      { kind: 'armor', id: 'dragon_mail', rate: 0.10 },
      { kind: 'item', id: 'class_crest', rate: 0.04 }
    ]
  },
  crimson_wyrm: {
    id: 'crimson_wyrm', name: '紅蓮竜イグニス', element: 'fire', statusResist: 50, isBoss: true,
    level: 33, exp: 560, gold: 880,
    stats: { hp: 240, mp: 36, str: 68, mag: 48, skl: 34, spd: 28, lck: 18, def: 48, res: 40, cha: 14 },
    weaponType: 'sword', atk: 48, mag: 0,
    drops: [
      { kind: 'weapon', id: 'dragon_slayer', rate: 0.35, rarityBonus: 0.5 },
      { kind: 'armor', id: 'flame_scale_armor', rate: 0.25, rarityBonus: 0.5 },
      { kind: 'item', id: 'hero_crest', rate: 0.08 }
    ]
  },
  abyss_sentinel: {
    id: 'abyss_sentinel', name: '深淵の衛士', element: 'thunder', statusResist: 35,
    level: 39, exp: 510, gold: 590,
    stats: { hp: 235, mp: 28, str: 84, mag: 58, skl: 40, spd: 34, lck: 20, def: 58, res: 52, cha: 14 },
    weaponType: 'lance', atk: 56, mag: 0,
    drops: [
      { kind: 'weapon', id: 'soul_reaper_scythe', rate: 0.14, rarityBonus: 0.5 },
      { kind: 'item', id: 'hero_crest', rate: 0.035 }
    ]
  },
  celestial_warden: {
    id: 'celestial_warden', name: '星界の番人', element: 'thunder', statusResist: 35,
    level: 38, exp: 480, gold: 560,
    stats: { hp: 230, mp: 30, str: 82, mag: 72, skl: 40, spd: 36, lck: 20, def: 56, res: 54, cha: 15 },
    weaponType: 'bow', atk: 56, mag: 0,
    drops: [
      { kind: 'weapon', id: 'celestial_bow', rate: 0.12 },
      { kind: 'weapon', id: 'genesis_staff', rate: 0.10 },
      { kind: 'armor', id: 'seraph_robe', rate: 0.12 },
      { kind: 'item', id: 'hero_crest', rate: 0.03 }
    ]
  },
  abyss_dragon: {
    id: 'abyss_dragon', name: '深淵竜バハムート', element: 'heatwave', statusResist: 65, isBoss: true,
    level: 48, exp: 1200, gold: 1800,
    stats: { hp: 420, mp: 60, str: 102, mag: 90, skl: 48, spd: 40, lck: 24, def: 68, res: 64, cha: 22 },
    weaponType: 'sword', atk: 68, mag: 0,
    drops: [
      { kind: 'weapon', id: 'dragon_slayer', rate: 0.45 },
      { kind: 'weapon', id: 'genesis_staff', rate: 0.35 },
      { kind: 'accessory', id: 'eternal_crown', rate: 0.40 },
      { kind: 'item', id: 'hero_crest', rate: 0.20 }
    ]
  },
  chaos_knight: {
    id: 'chaos_knight', name: '混沌の騎士', element: 'thunder', statusResist: 40,
    level: 46, exp: 680, gold: 760,
    stats: { hp: 310, mp: 32, str: 96, mag: 54, skl: 46, spd: 42, lck: 22, def: 70, res: 58, cha: 18 },
    weaponType: 'sword', atk: 66, mag: 0,
    drops: [
      { kind: 'weapon', id: 'void_breaker', rate: 0.08, rarityBonus: 0.5 },
      { kind: 'armor', id: 'void_aegis_armor', rate: 0.10, rarityBonus: 0.4 },
      { kind: 'item', id: 'hero_crest', rate: 0.04 }
    ]
  },
  elder_lich: {
    id: 'elder_lich', name: '太古のリッチ', element: 'ice', statusResist: 45,
    level: 48, exp: 740, gold: 820,
    stats: { hp: 270, mp: 80, str: 36, mag: 108, skl: 48, spd: 40, lck: 24, def: 54, res: 76, cha: 18 },
    weaponType: 'tome', atk: 0, mag: 72,
    drops: [
      { kind: 'weapon', id: 'apocalypse_tome', rate: 0.09, rarityBonus: 0.5 },
      { kind: 'armor', id: 'eternal_oracle_robe', rate: 0.10, rarityBonus: 0.4 },
      { kind: 'accessory', id: 'void_core_ring', rate: 0.07, rarityBonus: 0.5 },
      { kind: 'item', id: 'hero_crest', rate: 0.045 }
    ]
  },
  void_behemoth: {
    id: 'void_behemoth', name: '虚無の巨獣', element: 'earth', statusResist: 45,
    level: 50, exp: 820, gold: 900,
    stats: { hp: 380, mp: 20, str: 112, mag: 40, skl: 42, spd: 34, lck: 20, def: 80, res: 60, cha: 16 },
    weaponType: 'axe', atk: 76, mag: 0,
    drops: [
      { kind: 'weapon', id: 'chaos_axe', rate: 0.10, rarityBonus: 0.5 },
      { kind: 'armor', id: 'void_aegis_armor', rate: 0.12, rarityBonus: 0.5 },
      { kind: 'item', id: 'hero_crest', rate: 0.05 }
    ]
  },
  astral_valkyrie: {
    id: 'astral_valkyrie', name: '星天の戦乙女', element: 'wind', statusResist: 50,
    level: 54, exp: 980, gold: 1120,
    stats: { hp: 360, mp: 46, str: 116, mag: 76, skl: 58, spd: 54, lck: 28, def: 74, res: 72, cha: 24 },
    weaponType: 'lance', atk: 80, mag: 0,
    drops: [
      { kind: 'weapon', id: 'origin_lance', rate: 0.10, rarityBonus: 0.6 },
      { kind: 'weapon', id: 'astral_katana', rate: 0.08, rarityBonus: 0.6 },
      { kind: 'armor', id: 'origin_phantom_coat', rate: 0.11, rarityBonus: 0.5 },
      { kind: 'accessory', id: 'chronos_bracelet', rate: 0.08, rarityBonus: 0.6 },
      { kind: 'item', id: 'hero_crest', rate: 0.055 }
    ]
  },
  origin_seraph: {
    id: 'origin_seraph', name: '原初の熾天使', element: 'water', statusResist: 55,
    level: 56, exp: 1100, gold: 1260,
    stats: { hp: 350, mp: 90, str: 64, mag: 124, skl: 56, spd: 52, lck: 30, def: 70, res: 86, cha: 28 },
    weaponType: 'staff', atk: 20, mag: 84,
    drops: [
      { kind: 'weapon', id: 'origin_staff', rate: 0.11, rarityBonus: 0.6 },
      { kind: 'weapon', id: 'chronos_dagger', rate: 0.09, rarityBonus: 0.6 },
      { kind: 'armor', id: 'eternal_oracle_robe', rate: 0.12, rarityBonus: 0.5 },
      { kind: 'accessory', id: 'origin_crest_amulet', rate: 0.07, rarityBonus: 0.6 },
      { kind: 'item', id: 'hero_crest', rate: 0.06 }
    ]
  },
  void_emperor: {
    id: 'void_emperor', name: '虚無皇帝ゼノス', element: 'thunder', statusResist: 75, isBoss: true,
    level: 58, exp: 1850, gold: 2800,
    stats: { hp: 580, mp: 80, str: 126, mag: 110, skl: 58, spd: 50, lck: 28, def: 84, res: 80, cha: 26 },
    weaponType: 'sword', atk: 88, mag: 0,
    drops: [
      { kind: 'weapon', id: 'void_breaker', rate: 0.45, rarityBonus: 0.7 },
      { kind: 'weapon', id: 'apocalypse_tome', rate: 0.40, rarityBonus: 0.7 },
      { kind: 'accessory', id: 'void_core_ring', rate: 0.45, rarityBonus: 0.6 },
      { kind: 'item', id: 'hero_crest', rate: 0.25 }
    ]
  },
  origin_god: {
    id: 'origin_god', name: '原初神アストラル', element: 'heatwave', statusResist: 85, isBoss: true,
    level: 65, exp: 2800, gold: 4500,
    stats: { hp: 780, mp: 120, str: 142, mag: 144, skl: 66, spd: 58, lck: 34, def: 96, res: 96, cha: 32 },
    weaponType: 'tome', atk: 0, mag: 98,
    drops: [
      { kind: 'weapon', id: 'origin_lance', rate: 0.45, rarityBonus: 0.8 },
      { kind: 'weapon', id: 'origin_staff', rate: 0.45, rarityBonus: 0.8 },
      { kind: 'weapon', id: 'astral_katana', rate: 0.35, rarityBonus: 0.8 },
      { kind: 'accessory', id: 'origin_crest_amulet', rate: 0.50, rarityBonus: 0.8 },
      { kind: 'item', id: 'hero_crest', rate: 0.35 }
    ]
  },

  // ===== 転生前提エンドコンテンツ上位モンスター（6種） =====
  eclipse_paladin: {
    id: 'eclipse_paladin', name: '蝕月の聖騎士', element: 'ice', statusResist: 65,
    level: 82, exp: 2200, gold: 2500,
    stats: { hp: 720, mp: 60, str: 210, mag: 110, skl: 96, spd: 86, lck: 40, def: 145, res: 128, cha: 30 },
    weaponType: 'lance', atk: 145, mag: 0, hitBonus: 20, penPct: 15, dmgRedPct: 12,
    drops: [
      { kind: 'weapon', id: 'eclipse_halberd', rate: 0.09, rarityBonus: 0.7 },
      { kind: 'accessory', id: 'eclipse_star_ring', rate: 0.07, rarityBonus: 0.7 },
      { kind: 'item', id: 'hero_crest', rate: 0.08 }
    ]
  },
  nebula_archmage: {
    id: 'nebula_archmage', name: '星雲の大魔導', element: 'thunder', statusResist: 70,
    level: 85, exp: 2450, gold: 2800,
    stats: { hp: 620, mp: 140, str: 90, mag: 230, skl: 102, spd: 92, lck: 44, def: 118, res: 156, cha: 36 },
    weaponType: 'tome', atk: 0, mag: 155, hitBonus: 25, penPct: 18, dmgRedPct: 10,
    drops: [
      { kind: 'weapon', id: 'nebula_codex', rate: 0.09, rarityBonus: 0.7 },
      { kind: 'armor', id: 'chronos_eternity_robe', rate: 0.08, rarityBonus: 0.65 },
      { kind: 'item', id: 'hero_crest', rate: 0.085 }
    ]
  },
  star_devourer: {
    id: 'star_devourer', name: '星喰いの古竜', element: 'lava', statusResist: 75,
    level: 88, exp: 2850, gold: 3300,
    stats: { hp: 860, mp: 80, str: 240, mag: 160, skl: 94, spd: 82, lck: 42, def: 162, res: 142, cha: 34 },
    weaponType: 'axe', atk: 168, mag: 0, hitBonus: 22, penPct: 20, dmgRedPct: 15,
    drops: [
      { kind: 'weapon', id: 'star_eater_greataxe', rate: 0.09, rarityBonus: 0.75 },
      { kind: 'armor', id: 'star_devourer_plate', rate: 0.10, rarityBonus: 0.7 },
      { kind: 'item', id: 'hero_crest', rate: 0.10 }
    ]
  },
  chronos_seraph: {
    id: 'chronos_seraph', name: '時空の熾天使', element: 'storm', statusResist: 80,
    level: 112, exp: 4200, gold: 4800,
    stats: { hp: 1050, mp: 160, str: 160, mag: 320, skl: 138, spd: 132, lck: 56, def: 185, res: 225, cha: 48 },
    weaponType: 'staff', atk: 40, mag: 215, hitBonus: 45, penPct: 25, dmgRedPct: 20,
    drops: [
      { kind: 'weapon', id: 'chronos_divine_staff', rate: 0.10, rarityBonus: 0.8 },
      { kind: 'armor', id: 'chronos_eternity_robe', rate: 0.11, rarityBonus: 0.75 },
      { kind: 'weapon', id: 'abyssal_star_bow', rate: 0.08, rarityBonus: 0.8 },
      { kind: 'item', id: 'hero_crest', rate: 0.12 }
    ]
  },
  genesis_valkyrie: {
    id: 'genesis_valkyrie', name: '創世の戦乙女', element: 'thunder', statusResist: 82,
    level: 116, exp: 4600, gold: 5200,
    stats: { hp: 1180, mp: 100, str: 335, mag: 180, skl: 146, spd: 138, lck: 58, def: 215, res: 195, cha: 46 },
    weaponType: 'katana', atk: 228, mag: 0, hitBonus: 50, penPct: 28, dmgRedPct: 20,
    drops: [
      { kind: 'weapon', id: 'genesis_kagura_katana', rate: 0.10, rarityBonus: 0.8 },
      { kind: 'armor', id: 'genesis_valkyrie_coat', rate: 0.11, rarityBonus: 0.75 },
      { kind: 'weapon', id: 'infinity_twin_daggers', rate: 0.08, rarityBonus: 0.8 },
      { kind: 'item', id: 'hero_crest', rate: 0.13 }
    ]
  },
  omega_sovereign: {
    id: 'omega_sovereign', name: '終焉の覇王龍', element: 'heatwave', statusResist: 88,
    level: 120, exp: 5400, gold: 6200,
    stats: { hp: 1420, mp: 140, str: 365, mag: 280, skl: 140, spd: 118, lck: 60, def: 245, res: 220, cha: 54 },
    weaponType: 'sword', atk: 248, mag: 80, hitBonus: 48, penPct: 30, dmgRedPct: 25,
    drops: [
      { kind: 'weapon', id: 'omega_eternity_blade', rate: 0.09, rarityBonus: 0.85 },
      { kind: 'armor', id: 'star_devourer_plate', rate: 0.11, rarityBonus: 0.8 },
      { kind: 'accessory', id: 'omega_genesis_crown', rate: 0.07, rarityBonus: 0.85 },
      { kind: 'item', id: 'hero_crest', rate: 0.15 }
    ]
  },

  // ===== インスタンスダンジョン追加固有モンスター（16種） =====
  mud_slime: {
    id: 'mud_slime', name: 'マッドスライム', element: 'earth',
    level: 4, exp: 25, gold: 26,
    stats: { hp: 24, mp: 2, str: 10, mag: 4, skl: 7, spd: 6, lck: 5, def: 11, res: 7, cha: 2 },
    weaponType: 'dagger', atk: 7, mag: 0,
    drops: [
      { kind: 'armor', id: 'slime_coat', rate: 0.06, rarityBonus: 0.3 }
    ]
  },
  crystal_slime: {
    id: 'crystal_slime', name: 'クリスタルスライム', element: 'water', statusResist: 15,
    level: 6, exp: 36, gold: 44,
    stats: { hp: 28, mp: 14, str: 7, mag: 16, skl: 10, spd: 9, lck: 7, def: 12, res: 18, cha: 4 },
    weaponType: 'tome', atk: 0, mag: 13,
    drops: [
      { kind: 'accessory', id: 'crystal_slime_drop', rate: 0.08, rarityBonus: 0.4 }
    ]
  },
  goblin_sapper: {
    id: 'goblin_sapper', name: 'ゴブリン工兵', element: 'fire',
    level: 7, exp: 42, gold: 48,
    stats: { hp: 32, mp: 6, str: 16, mag: 8, skl: 14, spd: 14, lck: 7, def: 11, res: 9, cha: 4 },
    weaponType: 'dagger', atk: 14, mag: 0,
    drops: [
      { kind: 'accessory', id: 'war_drum_bracelet', rate: 0.06, rarityBonus: 0.35 }
    ]
  },
  goblin_berserker: {
    id: 'goblin_berserker', name: 'ゴブリンバーサーカー', element: 'earth', statusResist: 15,
    level: 9, exp: 58, gold: 66,
    stats: { hp: 46, mp: 4, str: 24, mag: 4, skl: 13, spd: 13, lck: 7, def: 14, res: 10, cha: 5 },
    weaponType: 'axe', atk: 20, mag: 0,
    drops: [
      { kind: 'weapon', id: 'goblin_crusher_axe', rate: 0.09, rarityBonus: 0.4 },
      { kind: 'item', id: 'class_crest', rate: 0.025 }
    ]
  },
  shrine_komainu: {
    id: 'shrine_komainu', name: '古社の狛犬', element: 'earth', statusResist: 20,
    level: 12, exp: 76, gold: 86,
    stats: { hp: 56, mp: 10, str: 28, mag: 14, skl: 18, spd: 18, lck: 10, def: 22, res: 18, cha: 6 },
    weaponType: 'lance', atk: 20, mag: 0,
    drops: [
      { kind: 'armor', id: 'kagura_robe', rate: 0.07, rarityBonus: 0.4 }
    ]
  },
  mist_tengu: {
    id: 'mist_tengu', name: '霧隠れの天狗', element: 'wind', statusResist: 25,
    level: 14, exp: 95, gold: 110,
    stats: { hp: 64, mp: 16, str: 30, mag: 22, skl: 24, spd: 28, lck: 12, def: 19, res: 20, cha: 8 },
    weaponType: 'katana', atk: 24, mag: 0,
    drops: [
      { kind: 'weapon', id: 'tengu_wind_katana', rate: 0.08, rarityBonus: 0.45 },
      { kind: 'item', id: 'class_crest', rate: 0.03 }
    ]
  },
  bone_archer: {
    id: 'bone_archer', name: 'ボーンアーチャー', element: 'ice', statusResist: 20,
    level: 18, exp: 128, gold: 140,
    stats: { hp: 72, mp: 8, str: 36, mag: 10, skl: 28, spd: 24, lck: 10, def: 22, res: 20, cha: 4 },
    weaponType: 'bow', atk: 28, mag: 0,
    drops: [
      { kind: 'armor', id: 'cursed_knight_plate', rate: 0.06, rarityBonus: 0.4 }
    ]
  },
  dullahan: {
    id: 'dullahan', name: 'デュラハン', element: 'ice', statusResist: 35,
    level: 21, exp: 175, gold: 205,
    stats: { hp: 108, mp: 14, str: 44, mag: 20, skl: 26, spd: 22, lck: 12, def: 32, res: 26, cha: 8 },
    weaponType: 'lance', atk: 34, mag: 0,
    drops: [
      { kind: 'weapon', id: 'dullahan_ice_lance', rate: 0.09, rarityBonus: 0.5 },
      { kind: 'item', id: 'class_crest', rate: 0.04 }
    ]
  },
  inferno_priest: {
    id: 'inferno_priest', name: '炎獄の竜司祭', element: 'fire', statusResist: 30,
    level: 28, exp: 265, gold: 295,
    stats: { hp: 115, mp: 42, str: 20, mag: 58, skl: 28, spd: 24, lck: 14, def: 28, res: 42, cha: 12 },
    weaponType: 'staff', atk: 8, mag: 44,
    drops: [
      { kind: 'weapon', id: 'crimson_inferno_staff', rate: 0.08, rarityBonus: 0.5 },
      { kind: 'item', id: 'class_crest', rate: 0.04 }
    ]
  },
  magma_wyvern: {
    id: 'magma_wyvern', name: 'マグマワイバーン', element: 'fire', statusResist: 35,
    level: 31, exp: 340, gold: 380,
    stats: { hp: 168, mp: 18, str: 66, mag: 28, skl: 30, spd: 28, lck: 14, def: 44, res: 34, cha: 10 },
    weaponType: 'axe', atk: 48, mag: 0,
    drops: [
      { kind: 'accessory', id: 'crimson_reverse_scale', rate: 0.08, rarityBonus: 0.55 },
      { kind: 'item', id: 'hero_crest', rate: 0.025 }
    ]
  },
  palace_swordmaiden: {
    id: 'palace_swordmaiden', name: '竜宮の剣姫', element: 'water', statusResist: 40,
    level: 38, exp: 495, gold: 560,
    stats: { hp: 215, mp: 26, str: 80, mag: 38, skl: 42, spd: 44, lck: 20, def: 52, res: 48, cha: 16 },
    weaponType: 'katana', atk: 56, mag: 0,
    drops: [
      { kind: 'armor', id: 'leviathan_scale_coat', rate: 0.08, rarityBonus: 0.55 },
      { kind: 'item', id: 'hero_crest', rate: 0.03 }
    ]
  },
  deep_leviathan: {
    id: 'deep_leviathan', name: '深海竜リヴァイア', element: 'water', statusResist: 45,
    level: 42, exp: 610, gold: 690,
    stats: { hp: 285, mp: 60, str: 56, mag: 94, skl: 42, spd: 36, lck: 20, def: 60, res: 64, cha: 18 },
    weaponType: 'tome', atk: 0, mag: 66,
    drops: [
      { kind: 'weapon', id: 'leviathan_tome', rate: 0.09, rarityBonus: 0.6 },
      { kind: 'item', id: 'hero_crest', rate: 0.04 }
    ]
  },
  dimension_automaton: {
    id: 'dimension_automaton', name: '次元の魔導機兵', element: 'thunder', statusResist: 45,
    level: 47, exp: 720, gold: 800,
    stats: { hp: 305, mp: 30, str: 96, mag: 56, skl: 52, spd: 42, lck: 20, def: 68, res: 62, cha: 14 },
    weaponType: 'bow', atk: 68, mag: 0,
    drops: [
      { kind: 'weapon', id: 'dimension_bow', rate: 0.08, rarityBonus: 0.6 },
      { kind: 'item', id: 'hero_crest', rate: 0.04 }
    ]
  },
  void_reaper: {
    id: 'void_reaper', name: '虚無の死神', element: 'ice', statusResist: 50,
    level: 51, exp: 860, gold: 960,
    stats: { hp: 335, mp: 42, str: 108, mag: 68, skl: 54, spd: 54, lck: 26, def: 66, res: 68, cha: 18 },
    weaponType: 'dagger', atk: 76, mag: 0,
    drops: [
      { kind: 'accessory', id: 'void_emperor_ring', rate: 0.07, rarityBonus: 0.65 },
      { kind: 'item', id: 'hero_crest', rate: 0.05 }
    ]
  },
  astral_arbiter: {
    id: 'astral_arbiter', name: '星界の審判者', element: 'thunder', statusResist: 55,
    level: 56, exp: 1080, gold: 1220,
    stats: { hp: 390, mp: 54, str: 118, mag: 82, skl: 58, spd: 52, lck: 28, def: 78, res: 76, cha: 24 },
    weaponType: 'sword', atk: 84, mag: 0,
    drops: [
      { kind: 'weapon', id: 'genesis_judgement_blade', rate: 0.07, rarityBonus: 0.7 },
      { kind: 'accessory', id: 'astral_sea_bracelet', rate: 0.06, rarityBonus: 0.7 },
      { kind: 'item', id: 'hero_crest', rate: 0.06 }
    ]
  },
  origin_colossus: {
    id: 'origin_colossus', name: '原初の守護巨神', element: 'earth', statusResist: 60,
    level: 60, exp: 1280, gold: 1480,
    stats: { hp: 460, mp: 30, str: 130, mag: 46, skl: 52, spd: 38, lck: 24, def: 92, res: 76, cha: 22 },
    weaponType: 'axe', atk: 92, mag: 0,
    drops: [
      { kind: 'armor', id: 'origin_god_plate', rate: 0.08, rarityBonus: 0.75 },
      { kind: 'accessory', id: 'astral_sea_bracelet', rate: 0.07, rarityBonus: 0.75 },
      { kind: 'item', id: 'hero_crest', rate: 0.07 }
    ]
  },

  // ===== ダンジョン限定レアエネミー（超低確率で限定使い魔をドロップ） =====
  platinum_slime: {
    id: 'platinum_slime', name: '✨ プラチナスライム', element: 'water', statusResist: 60,
    isRare: true, rareStarStones: 2,
    level: 10, exp: 420, gold: 600,
    stats: { hp: 48, mp: 20, str: 16, mag: 20, skl: 20, spd: 32, lck: 30, def: 34, res: 34, cha: 10 },
    weaponType: 'dagger', atk: 14, mag: 0,
    drops: [
      { kind: 'familiar', id: 'platinum_wisp', rate: 0.025 },
      { kind: 'accessory', id: 'crystal_slime_drop', rate: 0.45, rarityBonus: 0.6 },
      { kind: 'item', id: 'class_crest', rate: 0.20 }
    ]
  },
  golden_mimic: {
    id: 'golden_mimic', name: '✨ 黄金のミミック王', element: 'earth', statusResist: 65,
    isRare: true, rareStarStones: 4,
    level: 30, exp: 950, gold: 3500,
    stats: { hp: 185, mp: 30, str: 62, mag: 46, skl: 34, spd: 30, lck: 40, def: 52, res: 48, cha: 16 },
    weaponType: 'axe', atk: 46, mag: 0,
    drops: [
      { kind: 'familiar', id: 'golden_mimic_spirit', rate: 0.02 },
      { kind: 'accessory', id: 'crimson_reverse_scale', rate: 0.40, rarityBonus: 0.7 },
      { kind: 'item', id: 'hero_crest', rate: 0.15 }
    ]
  },
  astral_mirage_dragon: {
    id: 'astral_mirage_dragon', name: '✨ 星界の幻竜アストラ', element: 'thunder', statusResist: 75,
    isRare: true, rareStarStones: 7,
    level: 56, exp: 3200, gold: 6000,
    stats: { hp: 460, mp: 80, str: 118, mag: 116, skl: 58, spd: 56, lck: 45, def: 78, res: 78, cha: 26 },
    weaponType: 'tome', atk: 0, mag: 82,
    drops: [
      { kind: 'familiar', id: 'astral_mirage_drake', rate: 0.015 },
      { kind: 'weapon', id: 'genesis_judgement_blade', rate: 0.35, rarityBonus: 0.85 },
      { kind: 'accessory', id: 'astral_sea_bracelet', rate: 0.35, rarityBonus: 0.85 },
      { kind: 'item', id: 'hero_crest', rate: 0.30 }
    ]
  },

  // ===== 試練・極限ダンジョンモード限定乱入強敵 =====
  trial_warden: {
    id: 'trial_warden', name: '🔥 試練の守護者', element: 'thunder', statusResist: 55,
    isBoss: true, isModeGuardian: true,
    level: 35, exp: 750, gold: 1200,
    stats: { hp: 260, mp: 40, str: 72, mag: 56, skl: 38, spd: 34, lck: 20, def: 52, res: 46, cha: 16 },
    weaponType: 'sword', atk: 52, mag: 0,
    drops: [
      { kind: 'weapon', id: 'trial_excalibur', rate: 0.08, rarityBonus: 0.7 },
      { kind: 'armor', id: 'trial_valkyrie_armor', rate: 0.08, rarityBonus: 0.7 },
      { kind: 'item', id: 'hero_crest', rate: 0.15 }
    ]
  },
  heroic_phantom: {
    id: 'heroic_phantom', name: '💀 英雄の幻影', element: 'heatwave', statusResist: 80,
    isBoss: true, isModeGuardian: true,
    level: 62, exp: 2400, gold: 4000,
    stats: { hp: 640, mp: 100, str: 132, mag: 130, skl: 62, spd: 56, lck: 32, def: 88, res: 86, cha: 28 },
    weaponType: 'tome', atk: 0, mag: 90,
    drops: [
      { kind: 'weapon', id: 'heroic_eternal_grimoire', rate: 0.08, rarityBonus: 0.9 },
      { kind: 'armor', id: 'heroic_astral_mantle', rate: 0.08, rarityBonus: 0.9 },
      { kind: 'accessory', id: 'heroic_sovereign_crest', rate: 0.06, rarityBonus: 0.95 },
      { kind: 'familiar', id: 'eternal_star_dragon', rate: 0.02 }
    ]
  }
};

// 通常エリア（自動探索用）
export const AREAS = [
  {
    id: 'meadow',
    name: '静かな草原',
    recommendedLv: 1,
    rarityBonus: 0,
    description: 'スライムやゴブリンが徘徊する初心者向けの探索エリア。',
    encounters: [
      ['slime', 'slime'],
      ['slime', 'hornet'],
      ['goblin', 'wild_boar'],
      ['goblin', 'goblin', 'goblin_archer']
    ]
  },
  {
    id: 'forest',
    name: '霧の深い森',
    recommendedLv: 4,
    rarityBonus: 0.15,
    description: '人狼や古樹、精霊が潜む森。レア装備や「転職の証」も稀にドロップ。',
    encounters: [
      ['goblin', 'wolf', 'goblin_archer'],
      ['wolf', 'wolf', 'dark_mage'],
      ['treant', 'forest_sprite', 'wolf'],
      ['treant', 'goblin', 'dark_mage', 'forest_sprite']
    ]
  },
  {
    id: 'ruins',
    name: '古代遺跡の外縁',
    recommendedLv: 8,
    rarityBonus: 0.35,
    description: 'オーク戦士やゴーレム、守護者が守る危険地帯。上位装備と転職の証が狙いやすい。',
    encounters: [
      ['orc_warrior', 'wolf', 'dark_mage'],
      ['stone_golem', 'orc_warrior', 'banshee'],
      ['ruin_guardian', 'orc_warrior', 'dark_mage'],
      ['stone_golem', 'ruin_guardian', 'banshee']
    ]
  },
  {
    id: 'dragon_peak',
    name: '竜の峰',
    recommendedLv: 15,
    rarityBonus: 0.65,
    description: 'ワイバーンやドレイク、竜騎士が舞う霊峰。伝説級装備や「英雄の証」のドロップも狙える。',
    encounters: [
      ['wyvern', 'wyvern'],
      ['flame_drake', 'storm_harpy', 'wyvern'],
      ['wyvern', 'dragon_knight', 'storm_harpy'],
      ['dragon_knight', 'flame_drake', 'wyvern']
    ]
  },
  {
    id: 'celestial_sanctum',
    name: '星界の神殿',
    recommendedLv: 24,
    rarityBonus: 1.0,
    description: '熾天使や星界の番人が守る高難度エリア。神話級の秘宝と「英雄の証」を狙える。',
    encounters: [
      ['celestial_warden', 'dragon_knight'],
      ['seraph_knight', 'void_warlock', 'celestial_warden'],
      ['celestial_warden', 'seraph_knight', 'void_warlock']
    ]
  },
  {
    id: 'void_rift',
    name: '虚無の狭間',
    recommendedLv: 36,
    rarityBonus: 1.35,
    description: '次元の裂け目に広がる混沌の領域。隠し職業や最上級職の育成に最適なエンドコンテンツエリア。',
    encounters: [
      ['chaos_knight', 'elder_lich'],
      ['void_behemoth', 'chaos_knight', 'void_warlock'],
      ['chaos_knight', 'elder_lich', 'void_behemoth']
    ]
  },
  {
    id: 'origin_throne',
    name: '原初の玉座',
    recommendedLv: 46,
    rarityBonus: 1.7,
    description: '星天の戦乙女と原初の熾天使が守護する終末の聖地。最高峰の神話級武具が眠る。',
    encounters: [
      ['astral_valkyrie', 'chaos_knight'],
      ['origin_seraph', 'astral_valkyrie', 'elder_lich'],
      ['astral_valkyrie', 'origin_seraph', 'void_behemoth']
    ]
  },
  {
    id: 'astral_horizon',
    name: '星海の果て',
    recommendedLv: 85,
    rarityBonus: 2.0,
    description: '無転生の限界を超えた者だけが踏み込める星々の墓場。転生や★強化装備の育成に挑む上位領域。',
    encounters: [
      ['eclipse_paladin', 'nebula_archmage'],
      ['eclipse_paladin', 'star_devourer', 'nebula_archmage'],
      ['star_devourer', 'eclipse_paladin', 'eclipse_paladin']
    ]
  },
  {
    id: 'eternity_abyss',
    name: '終焉の創世域',
    recommendedLv: 115,
    rarityBonus: 2.35,
    description: '複数回の転生と神話★装備を前提とした最終領域。創世級の武具と「英雄の証」が眠る。',
    encounters: [
      ['genesis_valkyrie', 'chronos_seraph'],
      ['omega_sovereign', 'genesis_valkyrie', 'chronos_seraph'],
      ['omega_sovereign', 'chronos_seraph', 'star_devourer']
    ]
  }
];

export const RANDOM_NAMES = [
  'アレン', 'リア', 'ガルド', 'セレス', 'カイン', 'ミレイ', 'レオン', 'フィナ',
  'バルド', 'エリス', 'ゼクス', 'ノア', 'ルーク', 'シルフィ', 'ドラン', 'クララ'
];

// 盗賊系職業（宝箱・罠回避判定用）
export const THIEF_LINE_CLASSES = [
  'thief',
  'assassin',
  'treasure_hunter',
  'shadow_master',
  'grand_seeker',
  'nightmare_blade',
  'relic_monarch',
  'abyss_reaper',
  'mythic_explorer'
];

// 自動探索の周回難易度モード（1度きりの証消費で恒久解放・自由切替）
export const AUTO_EXPLORE_MODES = [
  {
    id: 'normal',
    name: '通常',
    badge: '',
    costItemId: null,
    costQty: 0,
    enemyHpMult: 1,
    enemyAtkMult: 1,
    enemyDefMult: 1,
    enemySpdMult: 1,
    enemyHitBonus: 0,
    enemyPenPct: 0,
    enemyDmgRedPct: 0,
    expMult: 1,
    goldMult: 1,
    rarityBonusAdd: 0,
    starStoneBonusChance: 0,
    description: '標準難易度（初期解放）'
  },
  {
    id: 'hard_1',
    name: '🔥 激戦Ⅰ',
    badge: '🔥激戦Ⅰ',
    costItemId: 'class_crest',
    costQty: 3,
    enemyHpMult: 1.6,
    enemyAtkMult: 1.3,
    enemyDefMult: 1.25,
    enemySpdMult: 1.08,
    enemyHitBonus: 8,
    enemyPenPct: 5,
    enemyDmgRedPct: 5,
    expMult: 1.5,
    goldMult: 1.5,
    rarityBonusAdd: 0.2,
    starStoneBonusChance: 0.005,
    description: '恒久解放(転職の証×3)：敵HP1.6倍・攻1.3倍・貫通5% / EXP・G 1.5倍 / レア+0.20 / 輝石率+0.5%'
  },
  {
    id: 'hard_2',
    name: '🔥 激戦Ⅱ',
    badge: '🔥激戦Ⅱ',
    costItemId: 'class_crest',
    costQty: 10,
    enemyHpMult: 2.3,
    enemyAtkMult: 1.6,
    enemyDefMult: 1.45,
    enemySpdMult: 1.18,
    enemyHitBonus: 16,
    enemyPenPct: 10,
    enemyDmgRedPct: 10,
    expMult: 2.1,
    goldMult: 2.1,
    rarityBonusAdd: 0.4,
    starStoneBonusChance: 0.01,
    description: '恒久解放(転職の証×10)：敵HP2.3倍・攻1.6倍・貫通/軽減10% / EXP・G 2.1倍 / レア+0.40 / 輝石率+1.0%'
  },
  {
    id: 'hell_1',
    name: '💀 煉獄Ⅰ',
    badge: '💀煉獄Ⅰ',
    costItemId: 'hero_crest',
    costQty: 3,
    enemyHpMult: 3.6,
    enemyAtkMult: 2.1,
    enemyDefMult: 1.8,
    enemySpdMult: 1.3,
    enemyHitBonus: 28,
    enemyPenPct: 18,
    enemyDmgRedPct: 15,
    expMult: 3.0,
    goldMult: 3.0,
    rarityBonusAdd: 0.65,
    starStoneBonusChance: 0.02,
    description: '恒久解放(英雄の証×3)：敵HP3.6倍・攻2.1倍・命中+28・貫通18% / EXP・G 3.0倍 / レア+0.65 / 輝石率+2.0%'
  },
  {
    id: 'hell_2',
    name: '☠️ 煉獄Ⅱ',
    badge: '☠️煉獄Ⅱ',
    costItemId: 'hero_crest',
    costQty: 10,
    enemyHpMult: 5.8,
    enemyAtkMult: 2.75,
    enemyDefMult: 2.25,
    enemySpdMult: 1.45,
    enemyHitBonus: 42,
    enemyPenPct: 26,
    enemyDmgRedPct: 22,
    expMult: 4.5,
    goldMult: 4.5,
    rarityBonusAdd: 0.95,
    starStoneBonusChance: 0.035,
    description: '恒久解放(英雄の証×10)：敵HP5.8倍・攻2.75倍・命中+42・貫通26%・軽減22% / EXP・G 4.5倍 / レア+0.95 / 輝石率+3.5%'
  },
  {
    id: 'abyss',
    name: '🌌 神域',
    badge: '🌌神域',
    costItemId: 'hero_crest',
    costQty: 25,
    enemyHpMult: 9.5,
    enemyAtkMult: 3.6,
    enemyDefMult: 2.8,
    enemySpdMult: 1.65,
    enemyHitBonus: 60,
    enemyPenPct: 35,
    enemyDmgRedPct: 30,
    expMult: 8.0,
    goldMult: 8.0,
    rarityBonusAdd: 1.3,
    starStoneBonusChance: 0.05,
    description: '恒久解放(英雄の証×25)：敵HP9.5倍・攻3.6倍・命中+60・貫通35%・軽減30% / EXP・G 8.0倍 / レア+1.30 / 輝石率+5.0%'
  }
];

// ダンジョン挑戦モード（証消費による高難易度化・潜るたびに消費）
export const DUNGEON_MODES = {
  normal: {
    id: 'normal',
    name: '通常',
    badge: '',
    costItemId: null,
    costQty: 0,
    enemyHpMult: 1,
    enemyAtkMult: 1,
    enemyDefMult: 1,
    enemySpdMult: 1,
    enemyHitBonus: 0,
    enemyPenPct: 0,
    enemyDmgRedPct: 0,
    expMult: 1,
    goldMult: 1,
    stoneMult: 1,
    stoneBonus: 0,
    rarityBonusAdd: 0,
    rareEnemyAdd: 0,
    trainingMult: 1,
    awakenMult: 1,
    awakenGainAdd: 0,
    bossExtraMonsterId: null,
    description: '通常難易度（アイテム消費なし）'
  },
  trial: {
    id: 'trial',
    name: '🔥 試練Ⅰ',
    badge: '🔥試練Ⅰ',
    costItemId: 'class_crest',
    costQty: 1,
    enemyHpMult: 1.5,
    enemyAtkMult: 1.3,
    enemyDefMult: 1.25,
    enemySpdMult: 1.08,
    enemyHitBonus: 10,
    enemyPenPct: 5,
    enemyDmgRedPct: 5,
    expMult: 1.6,
    goldMult: 1.6,
    stoneMult: 1.4,
    stoneBonus: 1,
    rarityBonusAdd: 0.3,
    rareEnemyAdd: 0.04,
    trainingMult: 1.4,
    awakenMult: 1.4,
    awakenGainAdd: 0.1,
    bossExtraMonsterId: 'trial_warden',
    description: '転職の証×1消費：敵HP1.5倍・攻1.3倍 / EXP・G1.6倍 / 輝石増量 / レア+0.30 / ボス戦に「試練の守護者」乱入'
  },
  trial2: {
    id: 'trial2',
    name: '🔥 試練Ⅱ',
    badge: '🔥試練Ⅱ',
    costItemId: 'class_crest',
    costQty: 3,
    enemyHpMult: 2.1,
    enemyAtkMult: 1.55,
    enemyDefMult: 1.45,
    enemySpdMult: 1.15,
    enemyHitBonus: 18,
    enemyPenPct: 12,
    enemyDmgRedPct: 10,
    expMult: 2.3,
    goldMult: 2.3,
    stoneMult: 1.8,
    stoneBonus: 2,
    rarityBonusAdd: 0.5,
    rareEnemyAdd: 0.07,
    trainingMult: 1.7,
    awakenMult: 1.7,
    awakenGainAdd: 0.15,
    bossExtraMonsterId: 'trial_warden',
    description: '転職の証×3消費：敵HP2.1倍・攻1.55倍 / EXP・G2.3倍 / 輝石1.8倍+2 / レア+0.50 / ボス戦に「試練の守護者」乱入'
  },
  heroic: {
    id: 'heroic',
    name: '💀 極限Ⅰ',
    badge: '💀極限Ⅰ',
    costItemId: 'hero_crest',
    costQty: 1,
    enemyHpMult: 3.4,
    enemyAtkMult: 2.05,
    enemyDefMult: 1.85,
    enemySpdMult: 1.3,
    enemyHitBonus: 30,
    enemyPenPct: 20,
    enemyDmgRedPct: 16,
    expMult: 3.2,
    goldMult: 3.2,
    stoneMult: 2.2,
    stoneBonus: 3,
    rarityBonusAdd: 0.75,
    rareEnemyAdd: 0.1,
    trainingMult: 2.0,
    awakenMult: 2.0,
    awakenGainAdd: 0.2,
    bossExtraMonsterId: 'heroic_phantom',
    description: '英雄の証×1消費：超強敵(HP3.4倍/攻2.05倍/貫通20%) / EXP・G3.2倍 / 輝石2.2倍+3 / レア+0.75 / 「英雄の幻影」乱入＆限定使い魔'
  },
  heroic2: {
    id: 'heroic2',
    name: '☠️ 極限Ⅱ',
    badge: '☠️極限Ⅱ',
    costItemId: 'hero_crest',
    costQty: 3,
    enemyHpMult: 5.5,
    enemyAtkMult: 2.65,
    enemyDefMult: 2.3,
    enemySpdMult: 1.45,
    enemyHitBonus: 48,
    enemyPenPct: 30,
    enemyDmgRedPct: 24,
    expMult: 5.0,
    goldMult: 5.0,
    stoneMult: 3.0,
    stoneBonus: 6,
    rarityBonusAdd: 1.1,
    rareEnemyAdd: 0.15,
    trainingMult: 2.5,
    awakenMult: 2.5,
    awakenGainAdd: 0.3,
    bossExtraMonsterId: 'heroic_phantom',
    description: '英雄の証×3消費：絶望級(HP5.5倍/攻2.65倍/貫通30%/軽減24%) / EXP・G5.0倍 / 輝石3倍+6 / レア+1.10 / 「英雄の幻影」乱入＆限定使い魔'
  }
};

// インスタンスダンジョン定義（Phase 3〜4）
export const DUNGEONS = [
  {
    id: 'slime_cave',
    sourceAreaId: 'meadow',
    name: 'スライムの巣穴',
    recommendedLv: 4,
    totalFloors: 2,
    stepsPerFloor: 4,
    rarityBonus: 0.1,
    trainingChance: 0.01,
    growthAwakenChance: 0.005,
    growthAwakenMin: 0.1,
    growthAwakenMax: 0.2,
    clearStarStones: 1,
    rareEnemyId: 'platinum_slime',
    rareEnemyChance: 0.06,
    description: '静かな草原の地下に広がる湿った洞窟。粘液や結晶のスライムが生息する。',
    normalEncounters: [
      ['slime', 'acid_slime'],
      ['mud_slime', 'acid_slime'],
      ['acid_slime', 'goblin']
    ],
    eliteEncounters: [
      ['crystal_slime', 'mud_slime', 'acid_slime'],
      ['acid_slime', 'acid_slime', 'goblin_archer']
    ],
    bossEncounter: ['king_slime', 'crystal_slime', 'mud_slime'],
    exclusiveLootIds: ['steel_sword', 'water_tome', 'heal_staff'],
    familiarPool: ['gnome', 'sylph'],
    familiarDropRate: 0.04
  },
  {
    id: 'goblin_fort',
    sourceAreaId: 'meadow',
    name: 'ゴブリンの砦',
    recommendedLv: 7,
    totalFloors: 3,
    stepsPerFloor: 5,
    rarityBonus: 0.25,
    trainingChance: 0.01,
    growthAwakenChance: 0.006,
    growthAwakenMin: 0.1,
    growthAwakenMax: 0.3,
    clearStarStones: 2,
    rareEnemyId: 'platinum_slime',
    rareEnemyChance: 0.06,
    description: 'ゴブリンたちが占拠する古い砦。工兵や狂戦士を退け、限定装備を狙おう。',
    normalEncounters: [
      ['goblin', 'goblin_sapper'],
      ['goblin', 'goblin_shaman', 'goblin_sapper'],
      ['goblin', 'goblin_archer', 'goblin_shaman']
    ],
    eliteEncounters: [
      ['goblin_berserker', 'goblin_shaman'],
      ['goblin_berserker', 'goblin_sapper', 'goblin_archer']
    ],
    bossEncounter: ['goblin_king', 'goblin_berserker', 'goblin_shaman'],
    exclusiveLootIds: ['goblin_slayer_blade', 'goblin_crusher_axe', 'hunter_bow', 'silver_dagger'],
    familiarPool: ['salamander', 'sylph', 'fortune_cat'],
    familiarDropRate: 0.06
  },
  {
    id: 'mist_shrine',
    sourceAreaId: 'forest',
    name: '霧森の古社',
    recommendedLv: 12,
    totalFloors: 3,
    stepsPerFloor: 5,
    rarityBonus: 0.35,
    trainingChance: 0.01,
    growthAwakenChance: 0.008,
    growthAwakenMin: 0.2,
    growthAwakenMax: 0.4,
    clearStarStones: 3,
    rareEnemyId: 'platinum_slime',
    rareEnemyChance: 0.06,
    description: '霧の深い森の奥に忘れられた古社。狛犬や天狗が参道を守護している。',
    normalEncounters: [
      ['shrine_komainu', 'cursed_fox'],
      ['cursed_fox', 'forest_sprite'],
      ['treant', 'shrine_komainu']
    ],
    eliteEncounters: [
      ['mist_tengu', 'shrine_komainu', 'cursed_fox'],
      ['mist_tengu', 'ruin_guardian', 'cursed_fox']
    ],
    bossEncounter: ['ancient_spirit_guardian', 'mist_tengu', 'shrine_komainu'],
    exclusiveLootIds: ['arcane_tome', 'saint_staff', 'thunder_katana', 'tengu_wind_katana'],
    familiarPool: ['sylph', 'undine', 'fortune_cat'],
    familiarDropRate: 0.07
  },
  {
    id: 'abyss_catacomb',
    sourceAreaId: 'ruins',
    name: '深淵の地下墓地',
    recommendedLv: 18,
    totalFloors: 4,
    stepsPerFloor: 6,
    rarityBonus: 0.55,
    trainingChance: 0.01,
    growthAwakenChance: 0.01,
    growthAwakenMin: 0.2,
    growthAwakenMax: 0.5,
    clearStarStones: 4,
    rareEnemyId: 'golden_mimic',
    rareEnemyChance: 0.06,
    description: '骸骨騎士やデュラハンが彷徨う禁断の地下迷宮。強力な限定装備と「転職の証」を狙える。',
    normalEncounters: [
      ['skeleton_knight', 'bone_archer'],
      ['skeleton_knight', 'bone_archer', 'wraith'],
      ['banshee', 'skeleton_knight', 'wraith']
    ],
    eliteEncounters: [
      ['dullahan', 'bone_archer', 'wraith'],
      ['dullahan', 'skeleton_knight', 'wraith']
    ],
    bossEncounter: ['lich_lord', 'dullahan', 'wraith'],
    exclusiveLootIds: ['abyssal_grimoire', 'soul_reaper_scythe', 'dullahan_ice_lance', 'thunder_katana'],
    familiarPool: ['undine', 'gnome', 'minerva_owl'],
    familiarDropRate: 0.09
  },
  {
    id: 'dragon_nest',
    sourceAreaId: 'dragon_peak',
    name: '紅蓮の竜巣',
    recommendedLv: 28,
    totalFloors: 4,
    stepsPerFloor: 6,
    rarityBonus: 0.8,
    trainingChance: 0.01,
    growthAwakenChance: 0.012,
    growthAwakenMin: 0.3,
    growthAwakenMax: 0.6,
    clearStarStones: 6,
    rareEnemyId: 'golden_mimic',
    rareEnemyChance: 0.06,
    description: '竜の峰の頂に隠された竜族の聖域。炎獄の竜司祭やマグマワイバーンが立ち塞がる。',
    normalEncounters: [
      ['crimson_hatchling', 'inferno_priest'],
      ['crimson_hatchling', 'flame_drake']
    ],
    eliteEncounters: [
      ['magma_wyvern', 'inferno_priest'],
      ['magma_wyvern', 'dragon_knight', 'crimson_hatchling']
    ],
    bossEncounter: ['crimson_wyrm', 'magma_wyvern', 'inferno_priest'],
    exclusiveLootIds: ['dragon_slayer', 'crimson_inferno_staff', 'thunder_katana', 'soul_reaper_scythe'],
    familiarPool: ['salamander', 'valkyrie_drake', 'minerva_owl'],
    familiarDropRate: 0.1
  },
  {
    id: 'eternal_abyss',
    sourceAreaId: 'celestial_sanctum',
    name: '永劫の竜宮',
    recommendedLv: 38,
    totalFloors: 5,
    stepsPerFloor: 7,
    rarityBonus: 1.0,
    trainingChance: 0.01,
    growthAwakenChance: 0.015,
    growthAwakenMin: 0.4,
    growthAwakenMax: 0.8,
    clearStarStones: 8,
    rareEnemyId: 'golden_mimic',
    rareEnemyChance: 0.06,
    description: '深淵竜バハムートと深海の眷属が眠る竜の聖域。伝説・神話級装備と「英雄の証」が狙える。',
    normalEncounters: [
      ['palace_swordmaiden', 'abyss_sentinel'],
      ['abyss_sentinel', 'void_warlock', 'palace_swordmaiden']
    ],
    eliteEncounters: [
      ['deep_leviathan', 'palace_swordmaiden'],
      ['deep_leviathan', 'seraph_knight', 'void_warlock']
    ],
    bossEncounter: ['abyss_dragon', 'deep_leviathan', 'palace_swordmaiden'],
    exclusiveLootIds: ['dragon_slayer', 'leviathan_tome', 'celestial_bow', 'genesis_staff'],
    familiarPool: ['valkyrie_drake', 'yggdrasil_sprout', 'minerva_owl'],
    familiarDropRate: 0.12
  },
  {
    id: 'void_labyrinth',
    sourceAreaId: 'void_rift',
    name: '虚無の迷宮',
    recommendedLv: 45,
    totalFloors: 5,
    stepsPerFloor: 7,
    rarityBonus: 1.4,
    trainingChance: 0.015,
    growthAwakenChance: 0.018,
    growthAwakenMin: 0.5,
    growthAwakenMax: 0.9,
    clearStarStones: 10,
    rareEnemyId: 'astral_mirage_dragon',
    rareEnemyChance: 0.06,
    description: '虚無皇帝ゼノスと次元の魔導機兵が支配する深層迷宮。神話級装備と隠し職向けの極限育成に挑める。',
    normalEncounters: [
      ['dimension_automaton', 'chaos_knight'],
      ['elder_lich', 'dimension_automaton', 'void_warlock']
    ],
    eliteEncounters: [
      ['void_reaper', 'dimension_automaton'],
      ['void_reaper', 'void_behemoth', 'elder_lich']
    ],
    bossEncounter: ['void_emperor', 'void_reaper', 'dimension_automaton'],
    exclusiveLootIds: ['void_breaker', 'dimension_bow', 'chaos_axe', 'apocalypse_tome'],
    familiarPool: ['valkyrie_drake', 'yggdrasil_sprout', 'minerva_owl'],
    familiarDropRate: 0.14
  },
  {
    id: 'origin_sanctuary',
    sourceAreaId: 'origin_throne',
    name: '原初の聖域',
    recommendedLv: 55,
    totalFloors: 6,
    stepsPerFloor: 8,
    rarityBonus: 1.8,
    trainingChance: 0.02,
    growthAwakenChance: 0.02,
    growthAwakenMin: 0.6,
    growthAwakenMax: 1.0,
    clearStarStones: 14,
    rareEnemyId: 'astral_mirage_dragon',
    rareEnemyChance: 0.06,
    description: '原初神アストラルと守護巨神が待ち受ける真の最終ダンジョン。最上級の神話武具と英雄の証が眠る。',
    normalEncounters: [
      ['astral_arbiter', 'astral_valkyrie'],
      ['origin_seraph', 'astral_arbiter', 'void_behemoth']
    ],
    eliteEncounters: [
      ['origin_colossus', 'astral_arbiter'],
      ['origin_colossus', 'astral_valkyrie', 'origin_seraph']
    ],
    bossEncounter: ['origin_god', 'origin_colossus', 'astral_arbiter'],
    exclusiveLootIds: ['genesis_judgement_blade', 'origin_lance', 'astral_katana', 'chronos_dagger', 'origin_staff'],
    familiarPool: ['valkyrie_drake', 'yggdrasil_sprout', 'minerva_owl'],
    familiarDropRate: 0.16
  },
  {
    id: 'endless_abyss',
    sourceAreaId: 'origin_throne',
    isEndless: true,
    alwaysUnlocked: true,
    name: '♾️ 無限の深淵回廊',
    recommendedLv: 80,
    totalFloors: null,
    stepsPerFloor: 5,
    rarityBonus: 1.8,
    trainingChance: 0.02,
    growthAwakenChance: 0.02,
    growthAwakenMin: 0.5,
    growthAwakenMax: 1.0,
    clearStarStones: 5,
    rareEnemyId: 'astral_mirage_dragon',
    rareEnemyChance: 0.07,
    description: '階層を降りるごとに敵のHP・攻防・貫通・命中が青天井に強化される無限迷宮。5階層ごとにチェックポイント解放＆限定使い魔「永劫竜ウロボロス」のチャンス！',
    normalEncounters: [
      ['astral_valkyrie', 'origin_seraph'],
      ['eclipse_paladin', 'nebula_archmage']
    ],
    eliteEncounters: [
      ['star_devourer', 'eclipse_paladin'],
      ['chronos_seraph', 'nebula_archmage']
    ],
    bossEncounter: ['origin_god', 'eclipse_paladin', 'nebula_archmage'],
    endlessTiers: [
      {
        minFloor: 1,
        normal: [
          ['astral_valkyrie', 'origin_seraph'],
          ['eclipse_paladin', 'astral_valkyrie'],
          ['nebula_archmage', 'origin_seraph']
        ],
        elite: [
          ['eclipse_paladin', 'nebula_archmage', 'astral_arbiter'],
          ['star_devourer', 'eclipse_paladin']
        ],
        bosses: [
          ['void_emperor', 'eclipse_paladin', 'nebula_archmage'],
          ['origin_god', 'star_devourer', 'nebula_archmage']
        ]
      },
      {
        minFloor: 6,
        normal: [
          ['eclipse_paladin', 'nebula_archmage'],
          ['star_devourer', 'eclipse_paladin'],
          ['chronos_seraph', 'nebula_archmage']
        ],
        elite: [
          ['star_devourer', 'chronos_seraph', 'eclipse_paladin'],
          ['genesis_valkyrie', 'nebula_archmage']
        ],
        bosses: [
          ['origin_god', 'genesis_valkyrie', 'chronos_seraph'],
          ['omega_sovereign', 'star_devourer', 'nebula_archmage']
        ]
      },
      {
        minFloor: 11,
        normal: [
          ['genesis_valkyrie', 'chronos_seraph'],
          ['omega_sovereign', 'star_devourer'],
          ['genesis_valkyrie', 'eclipse_paladin', 'chronos_seraph']
        ],
        elite: [
          ['omega_sovereign', 'genesis_valkyrie', 'chronos_seraph'],
          ['omega_sovereign', 'star_devourer', 'chronos_seraph']
        ],
        bosses: [
          ['omega_sovereign', 'genesis_valkyrie', 'chronos_seraph'],
          ['origin_god', 'omega_sovereign', 'genesis_valkyrie']
        ]
      }
    ],
    exclusiveLootIds: [
      'omega_eternity_blade',
      'genesis_kagura_katana',
      'star_eater_greataxe',
      'eclipse_halberd',
      'nebula_codex',
      'chronos_divine_staff',
      'abyssal_star_bow',
      'infinity_twin_daggers'
    ],
    familiarPool: ['eternity_ouroboros', 'astral_mirage_drake', 'valkyrie_drake'],
    familiarDropRate: 0.08
  }
];

// 使い魔種別定義
export const FAMILIAR_TYPES = {
  spirit: { id: 'spirit', name: '精霊' },
  beast: { id: 'beast', name: '幻獣' },
  dragon: { id: 'dragon', name: '竜族' }
};

// 使い魔マスター（4枠目装備・通常敵ドロップなし・ユニーク効果）
export const FAMILIARS = {
  salamander: {
    id: 'salamander',
    name: '紅蓮の火精',
    type: 'spirit',
    rarity: 'rare',
    element: 'fire',
    growthBonus: { str: 5, mag: 5 },
    skillChanceBonus: 5,
    combatBonus: { atk: 8, mag: 8 },
    description: '攻撃に火属性を付与。LvUP時の力・魔力成長率+5%、スキル発動率+5%。'
  },
  undine: {
    id: 'undine',
    name: '蒼海の氷精',
    type: 'spirit',
    rarity: 'rare',
    element: 'water',
    growthBonus: { mag: 6, res: 5 },
    skillChanceBonus: 5,
    combatBonus: { mp: 10, healBonus: 15 },
    description: '攻撃に水属性を付与。LvUP時の魔力+6%・魔防+5%、回復量+15%、スキル発動率+5%。'
  },
  sylph: {
    id: 'sylph',
    name: '翠風の小妖精',
    type: 'spirit',
    rarity: 'rare',
    element: 'wind',
    growthBonus: { spd: 6, skl: 5 },
    skillChanceBonus: 5,
    combatBonus: { eva: 8, initiativeBonus: 8 },
    description: '攻撃に風属性を付与。LvUP時の速さ+6%・技+5%、回避+8%、先制+8。'
  },
  gnome: {
    id: 'gnome',
    name: '岩窟の土精',
    type: 'spirit',
    rarity: 'rare',
    element: 'earth',
    growthBonus: { hp: 8, def: 6 },
    skillChanceBonus: 4,
    combatBonus: { hp: 20, def: 10, physDmgRed: 5 },
    description: '攻撃に土属性を付与。LvUP時のHP+8%・守備+6%、物防+10、被物-5%。'
  },
  fortune_cat: {
    id: 'fortune_cat',
    name: '黄金の招き猫',
    type: 'beast',
    rarity: 'epic',
    element: 'none',
    growthBonus: { lck: 10, cha: 8 },
    skillChanceBonus: 6,
    combatBonus: { dropBonus: 25, crit: 5 },
    description: 'LvUP時の幸運+10%・魅力+8%、ドロップ率+25%、会心+5%、スキル発動率+6%。'
  },
  minerva_owl: {
    id: 'minerva_owl',
    name: '賢者のフクロウ',
    type: 'beast',
    rarity: 'epic',
    element: 'none',
    growthBonus: { mp: 10, mag: 8, skl: 5 },
    skillChanceBonus: 10,
    combatBonus: { mp: 15, magPen: 10 },
    description: 'LvUP時のMP+10%・魔力+8%・技+5%、スキル発動率+10%、魔法貫通+10%。'
  },
  valkyrie_drake: {
    id: 'valkyrie_drake',
    name: '戦乙女のミニ竜',
    type: 'dragon',
    rarity: 'legendary',
    element: 'none',
    growthBonus: { hp: 5, str: 6, skl: 6, spd: 5 },
    skillChanceBonus: 12,
    combatBonus: { crit: 8, followUp: 10, physPen: 10 },
    description: 'LvUP時のHP/力/技/速さ成長率+5〜6%、スキル発動率+12%、追撃+10%、会心+8%。'
  },
  yggdrasil_sprout: {
    id: 'yggdrasil_sprout',
    name: '世界樹の若芽',
    type: 'spirit',
    rarity: 'mythic',
    element: 'none',
    growthBonus: { hp: 5, mp: 5, str: 4, mag: 4, skl: 4, spd: 4, lck: 4, def: 4, res: 4, cha: 4 },
    skillChanceBonus: 10,
    combatBonus: { hp: 25, mp: 15, healBonus: 10 },
    description: '全基礎ステータスの成長率+4〜5%、HP+25/MP+15、回復量+10%、スキル発動率+10%。'
  },
  platinum_wisp: {
    id: 'platinum_wisp',
    name: '白金の星精',
    type: 'spirit',
    rarity: 'legendary',
    element: 'wind',
    growthBonus: { hp: 6, mp: 6, spd: 8, lck: 8 },
    skillChanceBonus: 12,
    combatBonus: { eva: 14, initiativeBonus: 14, dropBonus: 20 },
    description: '【レアエネミー限定】プラチナスライムから極稀に誕生。HP/MP/速さ/幸運成長率UP、回避+14%、先制+14、泥+20%、スキル発動+12%。'
  },
  golden_mimic_spirit: {
    id: 'golden_mimic_spirit',
    name: '黄金箱の守護精',
    type: 'beast',
    rarity: 'mythic',
    element: 'earth',
    growthBonus: { hp: 8, str: 6, def: 8, lck: 14, cha: 12 },
    skillChanceBonus: 10,
    combatBonus: { hp: 35, def: 16, dropBonus: 55, crit: 10 },
    description: '【レアエネミー限定】黄金のミミック王から極稀に誕生。幸運+14%・魅力+12%、ドロップ率+55%、HP+35/物防+16/会心+10%。'
  },
  astral_mirage_drake: {
    id: 'astral_mirage_drake',
    name: '星界の幻竜',
    type: 'dragon',
    rarity: 'mythic',
    element: 'thunder',
    growthBonus: { hp: 8, mp: 8, str: 8, mag: 8, skl: 8, spd: 8, lck: 6, def: 6, res: 6, cha: 6 },
    skillChanceBonus: 16,
    combatBonus: { atk: 24, mag: 24, crit: 12, followUp: 14, physPen: 14, magPen: 14 },
    description: '【レアエネミー限定】星界の幻竜アストラから極稀に誕生。全基礎ステ成長率+6〜8%、物攻・魔攻+24、会心+12%、追撃+14%、物魔貫通+14%、スキル+16%。'
  },
  eternal_star_dragon: {
    id: 'eternal_star_dragon',
    name: '終焉の星竜',
    type: 'dragon',
    rarity: 'mythic',
    element: 'thunder',
    growthBonus: { hp: 10, mp: 10, str: 10, mag: 10, skl: 10, spd: 10, lck: 8, def: 8, res: 8, cha: 8 },
    skillChanceBonus: 20,
    combatBonus: { atk: 32, mag: 32, crit: 16, followUp: 18, physPen: 18, magPen: 18, dropBonus: 25 },
    description: '【極限ダンジョン限定】英雄の幻影から極稀に誕生。全基礎ステ成長率+8〜10%、物魔攻+32、会心+16%、追撃+18%、物魔貫通+18%、泥+25%、スキル+20%。'
  },
  eternity_ouroboros: {
    id: 'eternity_ouroboros',
    name: '永劫竜ウロボロス',
    type: 'dragon',
    rarity: 'mythic',
    element: 'heatwave',
    growthBonus: { hp: 12, mp: 10, str: 12, mag: 12, skl: 10, spd: 10, lck: 10, def: 10, res: 10, cha: 10 },
    skillChanceBonus: 18,
    combatBonus: { hp: 120, mp: 45, atk: 32, mag: 32, def: 22, res: 22, physDmgRed: 10, magDmgRed: 10, dropBonus: 30 },
    description: '【無限の深淵回廊限定】深層を統べる永劫竜。全能力成長率+10〜12%、HP+120/MP+45、攻+32/防+22、物魔軽減+10%、泥+30%、スキル+18%。'
  }
};

// MMO風サブストーリー・クエストシリーズ定義
export const QUEST_SERIES = [
  { id: 'flora', icon: '🌸', title: '花売りの少女', npc: 'フローラ', subtitle: '小さな希望と薬草の物語' },
  { id: 'dragon', icon: '🐉', title: '封印されたドラゴン', npc: 'イグニス', subtitle: '古竜との対話と覚醒' },
  { id: 'hero_youth', icon: '⚔️', title: '勇者を目指す青年', npc: 'レオン', subtitle: '憧れを現実にする試練' },
  { id: 'yggdrasil', icon: '🌱', title: '小さな苗木（ユグドラシル）', npc: '若木', subtitle: '世界樹へと育つ命の芽' },
  { id: 'old_cat', icon: '🐱', title: '街を見守る老猫', npc: 'クロ', subtitle: '気まぐれな守護者の恩返し' },
  { id: 'legend_mage', icon: '🧙', title: '伝説の魔法使い？', npc: 'アルケミア', subtitle: '忘れられた大魔導の謎' },
  { id: 'blacksmith', icon: '🔨', title: '見習い鍛冶師', npc: 'トール', subtitle: '魂の一振りを打つ日まで' },
  { id: 'ghost_knight', icon: '👻', title: '迷子の幽霊騎士', npc: 'セバス', subtitle: '誇り高き騎士の鎮魂歌' },
  { id: 'bard', icon: '🧭', title: '放浪の吟遊詩人', npc: 'オルフェ', subtitle: '英雄譚を紡ぐ旅路' },
  { id: 'oracle_miko', icon: '🌟', title: '星詠みの巫女', npc: 'ルナ', subtitle: '星辰が示す終末への導き' }
];

// 連鎖するクエスト一覧（prevQuestId 達成後に解放）
export const QUESTS = [
  // 🌸 花売りの少女
  {
    id: 'flora_1', seriesId: 'flora', step: 1, prevQuestId: null,
    title: '草原の花摘み',
    story: '「冒険者さん！風車の草原に咲く薬草をたくさん摘んできてくれませんか？」',
    condition: { type: 'area_clear', areaId: 'meadow', count: 30, label: '「静かな草原」で30回勝利' },
    rewards: { gold: 300 }
  },
  {
    id: 'flora_2', seriesId: 'flora', step: 2, prevQuestId: 'flora_1',
    title: '森の秘薬草',
    story: '「もっと珍しい花があれば、病気のみんなを助けられるんです！」',
    condition: { type: 'area_clear', areaId: 'forest', count: 80, label: '「霧の深い森」で80回勝利' },
    rewards: { gold: 800, items: { class_crest: 1 } }
  },
  {
    id: 'flora_3', seriesId: 'flora', step: 3, prevQuestId: 'flora_2',
    title: '花売りの笑顔',
    story: '「おかげで町のみんなが元気になりました！お礼に大切な花のお守りをどうぞ！」',
    condition: { type: 'dungeon_clear', dungeonId: 'goblin_fort', count: 3, label: '「ゴブリンの砦」を3回踏破' },
    rewards: {
      gold: 1500,
      uniqueEquip: { slot: 'accessory', templateId: 'lucky_amulet', rarity: 'epic', traits: ['blessed', 'greed', 'vital'] }
    }
  },

  // 🐉 封印されたドラゴン
  {
    id: 'dragon_1', seriesId: 'dragon', step: 1, prevQuestId: null,
    title: '古竜の気配',
    story: '『……我が眠りを妨げるのは誰だ。まずはその力を示してみよ』',
    condition: { type: 'area_clear', areaId: 'ruins', count: 80, label: '「古代遺跡」で80回勝利' },
    rewards: { gold: 1000 }
  },
  {
    id: 'dragon_2', seriesId: 'dragon', step: 2, prevQuestId: 'dragon_1',
    title: '封印を解く鍵',
    story: '『ほう、悪くない。ならば深淵の墓地に眠る死者の王を討ち、楔を砕け』',
    condition: { type: 'dungeon_clear', dungeonId: 'abyss_catacomb', count: 3, label: '「深淵の地下墓地」を3回踏破' },
    rewards: { gold: 2000, items: { hero_crest: 1 } }
  },
  {
    id: 'dragon_3', seriesId: 'dragon', step: 3, prevQuestId: 'dragon_2',
    title: '古竜の認めし者',
    story: '『見事だ！汝らに古き竜の騎士の秘伝と、我が眷属を授けよう！』',
    condition: { type: 'dungeon_clear', dungeonId: 'eternal_abyss', count: 3, label: '「永劫の竜宮」を3回踏破' },
    rewards: { unlockClassId: 'dragon_knight', familiarId: 'valkyrie_drake' }
  },

  // ⚔️ 勇者を目指す青年
  {
    id: 'hero_1', seriesId: 'hero_youth', step: 1, prevQuestId: null,
    title: '最初の一歩',
    story: '「俺もいつか伝説の勇者になるんだ！まずは実戦経験を積まないと！」',
    condition: { type: 'victories', count: 50, label: '戦闘で合計50回勝利' },
    rewards: { gold: 400 }
  },
  {
    id: 'hero_2', seriesId: 'hero_youth', step: 2, prevQuestId: 'hero_1',
    title: '迷宮への挑戦',
    story: '「ゴブリンの砦を何度も突破したのか！？すごいな、俺も負けてられない！」',
    condition: { type: 'dungeon_clear', dungeonId: 'goblin_fort', count: 3, label: '「ゴブリンの砦」を3回踏破' },
    rewards: { gold: 1000, items: { class_crest: 2 } }
  },
  {
    id: 'hero_3', seriesId: 'hero_youth', step: 3, prevQuestId: 'hero_2',
    title: '英雄の背中',
    story: '「あんたたちの強さは本物だ！家宝の剣、俺なんかよりあんたが持っててくれ！」',
    condition: { type: 'max_level', level: 25, label: '誰か1人が Lv.25 に到達' },
    rewards: {
      uniqueEquip: { slot: 'weapon', templateId: 'mithril_sword', rarity: 'epic', traits: ['sharp', 'deadly', 'vampire'] }
    }
  },

  // 🌱 小さな苗木（ユグドラシル）
  {
    id: 'ygg_1', seriesId: 'yggdrasil', step: 1, prevQuestId: null,
    title: '芽吹きの水やり',
    story: '街の片隅でかすかに光る小さな苗木。森の清らかな魔力に反応しているようだ。',
    condition: { type: 'area_clear', areaId: 'forest', count: 60, label: '「霧の深い森」で60回勝利' },
    rewards: { gold: 500 }
  },
  {
    id: 'ygg_2', seriesId: 'yggdrasil', step: 2, prevQuestId: 'ygg_1',
    title: '大樹の試練',
    story: '苗木から神聖な輝きが溢れ出した。さらなる深淵の魔力を求めているようだ。',
    condition: { type: 'dungeon_clear', dungeonId: 'abyss_catacomb', count: 3, label: '「深淵の地下墓地」を3回踏破' },
    rewards: { gold: 1200, items: { class_crest: 2 } }
  },
  {
    id: 'ygg_3', seriesId: 'yggdrasil', step: 3, prevQuestId: 'ygg_2',
    title: 'ユグドラシルの祝福',
    story: '輪廻転生を繰り返した魂の輝きに共鳴し、世界樹の若芽が仲間に加わった！',
    condition: { type: 'reclass_count', count: 2, label: '「初期職への転職」を累計2回実行' },
    rewards: { familiarId: 'yggdrasil_sprout' }
  },

  // 🐱 街を見守る老猫
  {
    id: 'cat_1', seriesId: 'old_cat', step: 1, prevQuestId: null,
    title: '日向ぼっこのお供',
    story: '「ニャー…（新米の割には悪くない目をしてるニャ。少し強くなったらまた来いニャ）」',
    condition: { type: 'max_level', level: 10, label: '誰か1人が Lv.10 に到達' },
    rewards: { gold: 300 }
  },
  {
    id: 'cat_2', seriesId: 'old_cat', step: 2, prevQuestId: 'cat_1',
    title: '夜のパトロール',
    story: '「ニャア！（洞窟の魔物がうるさいニャ！静かにしてこいニャ！）」',
    condition: { type: 'dungeon_clear', dungeonId: 'slime_cave', count: 3, label: '「スライムの巣穴」を3回踏破' },
    rewards: { gold: 900, items: { class_crest: 1 } }
  },
  {
    id: 'cat_3', seriesId: 'old_cat', step: 3, prevQuestId: 'cat_2',
    title: '招き猫の恩返し',
    story: '「ニャーン♪（気に入ったニャ！ワシの秘蔵っ子をお前さんたちに預けるニャ！）」',
    condition: { type: 'dungeon_clear', dungeonId: 'abyss_catacomb', count: 3, label: '「深淵の地下墓地」を3回踏破' },
    rewards: { familiarId: 'fortune_cat' }
  },

  // 🧙 伝説の魔法使い？
  {
    id: 'mage_1', seriesId: 'legend_mage', step: 1, prevQuestId: null,
    title: '魔力の残滓',
    story: '「ふぉっふぉっ、ワシこそ伝説の魔法使い！…え、杖？遺跡に忘れてきたんじゃよ」',
    condition: { type: 'area_clear', areaId: 'ruins', count: 60, label: '「古代遺跡」で60回勝利' },
    rewards: { gold: 800 }
  },
  {
    id: 'mage_2', seriesId: 'legend_mage', step: 2, prevQuestId: 'mage_1',
    title: '古文書の解読',
    story: '「ほほう、Tier 3 の高みに至った者がおるのか！大した修行の成果じゃな」',
    condition: { type: 'max_tier', tier: 3, label: '誰か1人が Tier 3 以上の職業に到達' },
    rewards: { gold: 1500, items: { hero_crest: 1 } }
  },
  {
    id: 'mage_3', seriesId: 'legend_mage', step: 3, prevQuestId: 'mage_2',
    title: '時空の真理',
    story: '「実はワシ、時空を超えてきた魔導士なんじゃ。奥義と賢者のフクロウを授けよう！」',
    condition: { type: 'dungeon_clear', dungeonId: 'eternal_abyss', count: 3, label: '「永劫の竜宮」を3回踏破' },
    rewards: { unlockClassId: 'chrono_mage', familiarId: 'minerva_owl' }
  },

  // 🔨 見習い鍛冶師
  {
    id: 'smith_1', seriesId: 'blacksmith', step: 1, prevQuestId: null,
    title: '鉄くず集め',
    story: '「兄ちゃん、鍛冶の練習に鉱石が足りねえんだ！洞窟でひと暴れしてきてくれよ！」',
    condition: { type: 'dungeon_clear', dungeonId: 'slime_cave', count: 2, label: '「スライムの巣穴」を2回踏破' },
    rewards: { gold: 500 }
  },
  {
    id: 'smith_2', seriesId: 'blacksmith', step: 2, prevQuestId: 'smith_1',
    title: '灼熱の鍛錬',
    story: '「竜の峰の炎なら伝説の鋼も打てるはずだ！霊峰の魔物を蹴散らしてきてくれ！」',
    condition: { type: 'area_clear', areaId: 'dragon_peak', count: 80, label: '「竜の峰」で80回勝利' },
    rewards: { gold: 1200, items: { class_crest: 2 } }
  },
  {
    id: 'smith_3', seriesId: 'blacksmith', step: 3, prevQuestId: 'smith_2',
    title: '魂を打つ槌',
    story: '「俺も一人前になれたよ！ルーンを刻む鍛冶師の技と特製鎧、受け取ってくれ！」',
    condition: { type: 'dungeon_clear', dungeonId: 'goblin_fort', count: 5, label: '「ゴブリンの砦」を5回踏破' },
    rewards: { unlockClassId: 'rune_smith', uniqueEquip: { slot: 'armor', templateId: 'knight_plate', rarity: 'epic', traits: ['sturdy', 'ward', 'vital'] } }
  },

  // 👻 迷子の幽霊騎士
  {
    id: 'ghost_1', seriesId: 'ghost_knight', step: 1, prevQuestId: null,
    title: '古城の噂',
    story: '「私はかつて王に仕えた騎士……自分が守るべき場所を思い出せないのだ」',
    condition: { type: 'area_clear', areaId: 'ruins', count: 100, label: '「古代遺跡」で100回勝利' },
    rewards: { gold: 1000 }
  },
  {
    id: 'ghost_2', seriesId: 'ghost_knight', step: 2, prevQuestId: 'ghost_1',
    title: '安らかな眠り',
    story: '「思い出した……！感謝する、友よ。この英雄の証を未来ある君たちに託そう」',
    condition: { type: 'dungeon_clear', dungeonId: 'abyss_catacomb', count: 5, label: '「深淵の地下墓地」を5回踏破' },
    rewards: { gold: 2000, items: { hero_crest: 2 } }
  },

  // 🧭 放浪の吟遊詩人
  {
    id: 'bard_1', seriesId: 'bard', step: 1, prevQuestId: null,
    title: '酒場の出会い',
    story: '「やあ旅人！いい物語は強い仲間から生まれるものさ。団員を増やしてみないかい？」',
    condition: { type: 'roster_count', count: 6, label: '仲間キャラクターを合計6人以上にする' },
    rewards: { gold: 400 }
  },
  {
    id: 'bard_2', seriesId: 'bard', step: 2, prevQuestId: 'bard_1',
    title: '千の戦いの詩',
    story: '「素晴らしい武勇伝だ！君たちの旅がさらに広がるようにこれを贈ろう！」',
    condition: { type: 'victories', count: 200, label: '戦闘で合計200回勝利' },
    rewards: { gold: 1500, items: { class_crest: 3 } }
  },

  // 🌟 星詠みの巫女
  {
    id: 'miko_1', seriesId: 'oracle_miko', step: 1, prevQuestId: null,
    title: '星々の観測',
    story: '「星々が新たな英雄の誕生を告げています…まずはこの大地を巡ってみてください」',
    condition: { type: 'area_clear', areaId: 'meadow', count: 100, label: '「静かな草原」で100回勝利' },
    rewards: { gold: 600 }
  },
  {
    id: 'miko_2', seriesId: 'oracle_miko', step: 2, prevQuestId: 'miko_1',
    title: '聖なる祈り',
    story: '「貴方の魂は清らかな光を放っています。さらなる高みを目指してくださいませ」',
    condition: { type: 'max_level', level: 20, label: '誰か1人が Lv.20 に到達' },
    rewards: { gold: 1500, items: { hero_crest: 1 } }
  },
  {
    id: 'miko_3', seriesId: 'oracle_miko', step: 3, prevQuestId: 'miko_2',
    title: '終末の星を超えて',
    story: '「深淵の竜宮すら踏破したのですね…星々の祝福が、永遠に貴方と共にありますように」',
    condition: { type: 'dungeon_clear', dungeonId: 'eternal_abyss', count: 5, label: '「永劫の竜宮」を5回踏破' },
    rewards: { gold: 5000, items: { hero_crest: 2 }, familiarId: 'undine' }
  },

  // ⚔️ 天空の戦乙女
  {
    id: 'valk_1', seriesId: 'valkyrie_trial', step: 1, prevQuestId: null,
    title: '霊峰の試練',
    story: '「気高き戦士たちよ。竜の峰を制する力があるなら、その武を示してみせよ！」',
    condition: { type: 'area_clear', areaId: 'dragon_peak', count: 60, label: '「竜の峰」で60回勝利' },
    rewards: { gold: 1500 }
  },
  {
    id: 'valk_2', seriesId: 'valkyrie_trial', step: 2, prevQuestId: 'valk_1',
    title: '戦乙女の資格',
    story: '「見事だ。紅蓮の竜巣を乗り越えた貴方たちに、秘伝の隠し職『戦乙女』を授けよう！」',
    condition: { type: 'dungeon_clear', dungeonId: 'dragon_nest', count: 3, label: '「紅蓮の竜巣」を3回踏破' },
    rewards: { unlockClassId: 'valkyrie', items: { class_crest: 1 } }
  },

  // 💀 禁断の古文書
  {
    id: 'necro_1', seriesId: 'forbidden_tome', step: 1, prevQuestId: null,
    title: '墓地の囁き',
    story: '「クク…死者の王リッチを何度も退けた者がいるとはな。興味深い…」',
    condition: { type: 'dungeon_clear', dungeonId: 'abyss_catacomb', count: 5, label: '「深淵の地下墓地」を5回踏破' },
    rewards: { gold: 1800 }
  },
  {
    id: 'necro_2', seriesId: 'forbidden_tome', step: 2, prevQuestId: 'necro_1',
    title: '深淵の禁術',
    story: '「深淵すら恐れぬその魂に敬意を表し、隠し職『死霊術師』の禁書を解放しよう」',
    condition: { type: 'dungeon_clear', dungeonId: 'eternal_abyss', count: 2, label: '「永劫の竜宮」を2回踏破' },
    rewards: { unlockClassId: 'necromancer', items: { class_crest: 1 } }
  },

  // 🌑 影の王座
  {
    id: 'shadow_1', seriesId: 'shadow_throne', step: 1, prevQuestId: null,
    title: '数多の影を越えて',
    story: '「……強者を探している。500もの魔物を屠った先に、真の影が待っている」',
    condition: { type: 'total_kills', count: 500, label: 'モンスターを累計500体討伐' },
    rewards: { gold: 2500, items: { hero_crest: 1 } }
  },
  {
    id: 'shadow_2', seriesId: 'shadow_throne', step: 2, prevQuestId: 'shadow_1',
    title: '影の君主',
    story: '「深淵竜をも退けたか…認めよう。お前こそが隠し職『影の君主』を継ぐ者だ」',
    condition: { type: 'dungeon_clear', dungeonId: 'eternal_abyss', count: 5, label: '「永劫の竜宮」を5回踏破' },
    rewards: { unlockClassId: 'shadow_monarch' }
  }
];

// 星屑の祭壇：永続祝福マスター
export const STAR_BLESSINGS = [
  {
    id: 'rarity_boost',
    name: '幸運の祝福（レア率UP）',
    maxLevel: 25,
    baseCost: 5,
    costStep: 3,
    perLevel: 0.03,
    unit: 'rarityBonus',
    formatEffect: lv => `装備レア度補正 +${(lv * 0.03).toFixed(2)}`
  },
  {
    id: 'battle_speed',
    name: '疾風の加護（戦闘間隔緩和）',
    maxLevel: 8,
    baseCost: 8,
    costStep: 6,
    perLevel: 100,
    unit: 'ms',
    formatEffect: lv => `基本戦闘間隔 ${Math.max(200, 1000 - lv * 100)}ms (-${lv * 100}ms)`
  },
  {
    id: 'growth_boost',
    name: '成長の祝福（基礎成長率UP）',
    maxLevel: 30,
    baseCost: 6,
    costStep: 4,
    perLevel: 1,
    unit: '%',
    formatEffect: lv => `全基礎ステ成長率 +${lv}%`
  },
  {
    id: 'training_boost',
    name: '極限鍛錬の加護',
    maxLevel: 25,
    baseCost: 8,
    costStep: 5,
    perLevel: 0.002,
    unit: 'chance',
    formatEffect: lv => `踏破時ステ+1確率 +${(lv * 0.2).toFixed(1)}%`
  },
  {
    id: 'growth_awaken_boost',
    name: '潜在覚醒の加護（成長率育成）',
    maxLevel: 30,
    baseCost: 8,
    costStep: 5,
    perLevel: 0.005,
    unit: 'chance',
    formatEffect: lv => `踏破時の成長率UP発生率 +${(lv * 0.5).toFixed(1)}%`
  },
  {
    id: 'exp_gold_boost',
    name: '導きの祝福（EXP & G）',
    maxLevel: 25,
    baseCost: 4,
    costStep: 3,
    perLevel: 0.1,
    unit: 'mult',
    formatEffect: lv => `獲得EXP・ゴールド +${lv * 10}%`
  },
  {
    id: 'rare_enemy_boost',
    name: '希少遭遇の加護（レアエネミー）',
    maxLevel: 15,
    baseCost: 10,
    costStep: 6,
    perLevel: 0.01,
    unit: 'chance',
    formatEffect: lv => `ダンジョンのレアエネミー遭遇率 +${lv}%`
  }
];

// 星屑の輝石：秘宝交換所マスター
export const STAR_EXCHANGES = [
  {
    id: 'ex_class_crest',
    name: '転職の証 ×1',
    cost: 12,
    kind: 'item',
    itemId: 'class_crest',
    qty: 1,
    description: 'Tier 3〜4 クラスチェンジに必要な貴重な証。'
  },
  {
    id: 'ex_hero_crest',
    name: '英雄の証 ×1',
    cost: 35,
    kind: 'item',
    itemId: 'hero_crest',
    qty: 1,
    description: '最終職（Tier 5）へのクラスチェンジに必要な伝説の証。'
  },
  {
    id: 'ex_salamander',
    name: '使い魔「紅蓮の火精」',
    cost: 40,
    kind: 'familiar',
    familiarId: 'salamander',
    description: '火属性付与＋力/魔力成長率+5%＋スキル発動率+5%。'
  },
  {
    id: 'ex_fortune_cat',
    name: '使い魔「黄金の招き猫」',
    cost: 60,
    kind: 'familiar',
    familiarId: 'fortune_cat',
    description: '幸運+10%・魅力+8%成長率＋ドロップ率+25%。'
  },
  {
    id: 'ex_mythic_blade',
    name: '[伝説] ミスリルソード',
    cost: 80,
    kind: 'uniqueEquip',
    uniqueEquip: {
      slot: 'weapon',
      templateId: 'mithril_sword',
      rarity: 'legendary',
      traits: ['sharp', 'deadly', 'vampire', 'swift']
    },
    description: '鋭利・必殺・吸血・疾風の4特性が付いた伝説の魔剣。'
  },
  {
    id: 'ex_yggdrasil',
    name: '使い魔「世界樹の若芽」',
    cost: 100,
    kind: 'familiar',
    familiarId: 'yggdrasil_sprout',
    description: '全基礎ステ成長率+4〜5%＋回復量+10%＋スキル発動率+10%。'
  }
];
