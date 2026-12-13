import {
  STAT_KEYS,
  RACES,
  CLASSES,
  CLASS_TREES,
  PERSONALITIES,
  WEAPONS,
  WEAPON_TYPES,
  ELEMENTS,
  ELEMENT_COMBINATIONS,
  getAllowedArmors,
  RARITIES
} from '../data/masterData.js';
import { getWeaponTraitEffects, getEffectiveEquipStats } from './loot.js';

/**
 * 次のレベルに必要な経験値（種族ごとの必要EXP補正を反映）
 */
export function getExpForNextLevel(level, raceId = null) {
  const base = level * 70 + level * level * 10;
  const mult = raceId ? RACES[raceId]?.expMult || 1 : 1;
  return Math.max(10, Math.round(base * mult));
}

/**
 * キャラクターの実際の最大レベルを計算（最終職は種族ごとのLv上限補正を適用）
 */
export function getCharacterMaxLevel(characterOrClassId, raceId = null) {
  const classId =
    typeof characterOrClassId === 'object' && characterOrClassId !== null
      ? characterOrClassId.classId
      : characterOrClassId;
  const resolvedRaceId =
    raceId ||
    (typeof characterOrClassId === 'object' && characterOrClassId !== null
      ? characterOrClassId.raceId
      : null);
  const cls = CLASSES[classId];
  const baseMax = cls?.maxLevel || 10;
  if (baseMax >= 100) {
    const raceBonus = RACES[resolvedRaceId]?.maxLevelBonus || 0;
    return Math.max(50, baseMax + raceBonus);
  }
  return baseMax;
}

/**
 * キャラクター新規生成
 */
export function createCharacter({
  id,
  name,
  raceId,
  classId,
  personalityId,
  equippedWeaponUid = null,
  equippedArmorUid = null,
  equippedAccessoryUid = null,
  equippedFamiliarUid = null
}) {
  const race = RACES[raceId];
  const cls = CLASSES[classId];
  if (!race || !cls) {
    throw new Error(`Invalid raceId (${raceId}) or classId (${classId})`);
  }

  const baseStats = {};
  for (const key of STAT_KEYS) {
    baseStats[key] = (race.baseStats[key] || 0) + (cls.statBonus?.[key] || 0);
  }

  return {
    id: id || `char_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name,
    raceId,
    classId,
    classHistory: [classId],
    personalityId,
    level: 1,
    exp: 0,
    baseStats,
    growthBonus: {},
    growthAwakenCount: 0,
    equippedWeaponUid,
    equippedArmorUid,
    equippedAccessoryUid,
    equippedFamiliarUid
  };
}

const round1 = n => Math.round(n * 10) / 10;

/**
 * キャラクターの成長率内訳(%)を計算（基礎成長率と底上げ分を分離）
 * 基礎成長率は最低5%保証
 */
export function getGrowthRateBreakdown(character, familiar = null, extraGrowthPct = 0) {
  const race = RACES[character.raceId];
  const cls = CLASSES[character.classId];
  const personality = PERSONALITIES[character.personalityId];
  const reclassBonus = Math.min(20, (character.reclassCount || 0) * 2);
  const talentBonus = Math.min(10, character.talentCount || 0);

  const breakdown = {};
  for (const key of STAT_KEYS) {
    const baseRaw =
      (race?.growthRates[key] || 0) +
      (cls?.growthMod[key] || 0) +
      (personality?.growthMod[key] || 0);
    const base = Math.max(5, round1(baseRaw));
    const famMult = race?.familiarBonusMult || 1;
    const familiarBonus = round1((familiar?.growthBonus?.[key] || 0) * famMult);
    const blessingBonus = round1(extraGrowthPct || 0);
    const potentialBonus = round1(character.growthBonus?.[key] || 0);
    const bonus = round1(familiarBonus + reclassBonus + talentBonus + blessingBonus + potentialBonus);
    const total = round1(base + bonus);
    breakdown[key] = {
      base,
      bonus,
      total,
      familiarBonus,
      reclassBonus,
      talentBonus,
      blessingBonus,
      potentialBonus
    };
  }
  return breakdown;
}

/**
 * キャラクターの成長率(%)を計算
 * 最低5%保証
 */
export function getGrowthRates(character, familiar = null, extraGrowthPct = 0) {
  const breakdown = getGrowthRateBreakdown(character, familiar, extraGrowthPct);
  const rates = {};
  for (const key of STAT_KEYS) {
    rates[key] = breakdown[key].total;
  }
  return rates;
}

/**
 * FE式確率成長によるレベルアップ処理（100%/200%/300%超えの複数成長対応）
 */
export function levelUpCharacter(character, familiar = null, extraGrowthPct = 0) {
  const maxLv = getCharacterMaxLevel(character);
  if (character.level >= maxLv) {
    return null;
  }

  const rates = getGrowthRates(character, familiar, extraGrowthPct);
  const gains = {};
  character.level += 1;

  for (const key of STAT_KEYS) {
    const rate = rates[key];
    const guaranteed = Math.floor(rate / 100);
    const remainder = rate - guaranteed * 100;
    const gain = guaranteed + (Math.random() * 100 < remainder ? 1 : 0);
    if (gain > 0) {
      character.baseStats[key] += gain;
      gains[key] = gain;
    }
  }

  return gains;
}

/**
 * クラスチェンジ可能か判定
 */
function hasMasteredTreeTier5(history, tree) {
  const treeClasses = new Set(tree.branches.flat());
  const learnedTier5InTree = new Set(
    (history || []).filter(cid => treeClasses.has(cid) && CLASSES[cid]?.tier === 5)
  );
  return learnedTier5InTree.size >= 2;
}

export function isLineageTier5Unlocked(character, targetClassId) {
  const targetCls = CLASSES[targetClassId];
  if (!targetCls || targetCls.tier !== 5) return false;
  const history = character?.classHistory || [character?.classId];
  for (const tree of CLASS_TREES) {
    const treeClasses = new Set(tree.branches.flat());
    if (!treeClasses.has(targetClassId)) continue;
    if (hasMasteredTreeTier5(history, tree)) {
      return true;
    }
  }
  return false;
}

export function getAvailablePromotionIds(character, unlockedHiddenClasses = []) {
  const currentCls = CLASSES[character?.classId];
  if (!currentCls) return [];
  const result = new Set(currentCls.nextClasses || []);

  // クエストで解放された隠し職業
  for (const hiddenId of unlockedHiddenClasses || []) {
    if (CLASSES[hiddenId]?.hiddenUnlock && hiddenId !== character.classId) {
      result.add(hiddenId);
    }
  }

  // 同系統のTier5職業を2つとも習得済みの場合、その系統のTier5最上級職を解禁
  const history = character?.classHistory || [character?.classId];
  for (const tree of CLASS_TREES) {
    if (hasMasteredTreeTier5(history, tree)) {
      for (const branch of tree.branches) {
        const topId = branch[branch.length - 1];
        if (topId && topId !== character.classId && CLASSES[topId]?.tier === 5) {
          result.add(topId);
        }
      }
    }
  }

  return [...result];
}

export function canClassChange(character, targetClassId, itemsOrCrestCount = 0, unlockedHiddenClasses = []) {
  const currentCls = CLASSES[character.classId];
  const targetCls = CLASSES[targetClassId];
  if (!currentCls || !targetCls) return { ok: false, reason: '職業データ不正' };
  const isNormalNext = (currentCls.nextClasses || []).includes(targetClassId);
  const isUnlockedHidden = Boolean(
    targetCls.hiddenUnlock && (unlockedHiddenClasses || []).includes(targetClassId)
  );
  const isLineageMastery = isLineageTier5Unlocked(character, targetClassId);

  if (!isNormalNext && !isUnlockedHidden && !isLineageMastery) {
    return { ok: false, reason: '派生先ではありません' };
  }
  if (targetCls.hiddenUnlock && !(unlockedHiddenClasses || []).includes(targetClassId)) {
    return { ok: false, reason: 'クエストで解放が必要' };
  }

  const requiredLv = isNormalNext
    ? currentCls.maxLevel
    : Math.min(currentCls.maxLevel, targetCls.tier >= 5 ? 20 : 15);

  if (character.level < requiredLv) {
    return { ok: false, reason: `Lv.${requiredLv} 到達が必要` };
  }
  const crestCount =
    typeof itemsOrCrestCount === 'number'
      ? itemsOrCrestCount
      : itemsOrCrestCount?.class_crest || 0;
  const heroCrestCount =
    typeof itemsOrCrestCount === 'object' ? itemsOrCrestCount?.hero_crest || 0 : 0;

  if (targetCls.requiresCrest && crestCount < 1) {
    return { ok: false, reason: '「転職の証」が1個必要' };
  }
  if (targetCls.requiresHeroCrest && heroCrestCount < 1) {
    return { ok: false, reason: '「英雄の証」が1個必要' };
  }
  return { ok: true, reason: '' };
}

/**
 * クラスチェンジ実行
 */
export function applyClassChange(character, targetClassId) {
  const targetCls = CLASSES[targetClassId];
  if (!targetCls) return false;
  if (!Array.isArray(character.classHistory)) {
    character.classHistory = [character.classId];
  }
  if (!character.classHistory.includes(character.classId)) {
    character.classHistory.push(character.classId);
  }
  character.classId = targetClassId;
  if (!character.classHistory.includes(targetClassId)) {
    character.classHistory.push(targetClassId);
  }
  if (targetCls.promotionBonus) {
    for (const [k, v] of Object.entries(targetCls.promotionBonus)) {
      character.baseStats[k] = (character.baseStats[k] || 0) + v;
    }
  }
  return true;
}

/**
 * 初期職業（Tier 1）への転職（転生/再修行）が可能か判定
 */
export function canReclassToTier1(character, targetClassId) {
  const targetCls = CLASSES[targetClassId];
  if (!targetCls || targetCls.tier !== 1) {
    return { ok: false, reason: '初期職業（Tier 1）のみ選択可能です' };
  }
  if (character.level < 2 && character.classId === targetClassId) {
    return { ok: false, reason: 'Lv.2以上または他職からの転職が必要です' };
  }
  return { ok: true, reason: '' };
}

/**
 * 高レベル転生ボーナスの情報を計算する
 */
export function getReclassBonusInfo(character) {
  const lv = character?.level || 1;
  const baseKeep = RACES[character?.raceId]?.reclassKeepRatio || 0.8;
  const lvKeepBonus = Math.min(0.15, Math.floor(lv / 20) * 0.025);
  const keepRatio = Math.min(0.95, Math.round((baseKeep + lvKeepBonus) * 1000) / 1000);
  const potentialGain = lv >= 120 ? 1.2 : lv >= 100 ? 0.8 : lv >= 50 ? 0.3 : 0;
  return { baseKeep, lvKeepBonus, keepRatio, potentialGain };
}

/**
 * 初期職業（Tier 1）への転職を実行（レベル1へリセット・高Lv引き継ぎ＆成長率ボーナス・職歴記録）
 */
export function applyReclassToTier1(character, targetClassId) {
  const check = canReclassToTier1(character, targetClassId);
  if (!check.ok) return { ok: false };

  if (!Array.isArray(character.classHistory)) {
    character.classHistory = [character.classId];
  }
  if (!character.classHistory.includes(character.classId)) {
    character.classHistory.push(character.classId);
  }

  const info = getReclassBonusInfo(character);
  for (const key of STAT_KEYS) {
    character.baseStats[key] = Math.max(1, Math.floor((character.baseStats[key] || 1) * info.keepRatio));
  }

  let potentialKey = null;
  if (info.potentialGain > 0) {
    potentialKey = STAT_KEYS[Math.floor(Math.random() * STAT_KEYS.length)];
    if (!character.growthBonus) character.growthBonus = {};
    character.growthBonus[potentialKey] = round1(
      (character.growthBonus[potentialKey] || 0) + info.potentialGain
    );
    character.growthAwakenCount = (character.growthAwakenCount || 0) + 1;
  }

  character.reclassCount = (character.reclassCount || 0) + 1;
  character.classId = targetClassId;
  if (!character.classHistory.includes(targetClassId)) {
    character.classHistory.push(targetClassId);
  }
  character.level = 1;
  character.exp = 0;
  return { ok: true, keepRatio: info.keepRatio, potentialKey, potentialGain: info.potentialGain };
}

/**
 * アクティブスキルの発動確率(%)を計算（基礎ステータスに応じて増減）
 */
export function getActiveSkillActivationChance(characterOrUnit, skill, familiar = null) {
  if (!skill) return 0;
  const statVal = characterOrUnit?.baseStats?.[skill.scaleStat] || 0;
  const famBonus = characterOrUnit?.combat?.skillChanceBonus || familiar?.skillChanceBonus || 0;
  const raw = (skill.baseChance || 15) + Math.floor(statVal * (skill.statFactor || 0.6)) + famBonus;
  return Math.max(10, Math.min(90, raw));
}

/**
 * 種族依存のレベル熟練ボーナス（10Lvごと）を計算する
 */
export function getRaceLevelMastery(character) {
  const race = RACES[character?.raceId];
  const tier = Math.floor((character?.level || 1) / 10);
  const effects = {};
  if (tier > 0 && race?.levelMastery?.per10Lv) {
    for (const [k, v] of Object.entries(race.levelMastery.per10Lv)) {
      effects[k] = round1(v * tier);
    }
  }
  return {
    tier,
    description: race?.levelMastery?.description || '',
    effects
  };
}

export function getRaceSkillEffects(character) {
  const race = RACES[character?.raceId];
  const lv = character?.level || 1;
  const fx = {};
  if (race && Array.isArray(race.raceSkills)) {
    for (const sk of race.raceSkills) {
      if (lv >= sk.unlockLv && sk.effects) {
        for (const [k, v] of Object.entries(sk.effects)) {
          if (typeof v === 'boolean') {
            if (v) fx[k] = true;
          } else {
            fx[k] = round1((fx[k] || 0) + v);
          }
        }
      }
    }
  }
  const mastery = getRaceLevelMastery(character);
  for (const [k, v] of Object.entries(mastery.effects)) {
    fx[k] = round1((fx[k] || 0) + v);
  }
  return fx;
}

/**
 * 基礎ステータス + 装備 → 戦闘ステータス変換（閾値ボーナス・武器特性含む）
 */
export function calculateCombatStats(character, equipArg = null) {
  const s = character.baseStats;
  const race = RACES[character.raceId] || {};
  const cls = CLASSES[character.classId] || {};
  const passives = cls.passives || {};
  const raceFx = getRaceSkillEffects(character);
  const equipMult = race.equipStatMult || 1;
  const famMult = race.familiarBonusMult || 1;
  const extraTier = race.thresholdBonusTier || 0;

  let weapon = null;
  let armor = null;
  let accessory = null;
  let familiar = null;

  if (
    equipArg &&
    ('weapon' in equipArg || 'armor' in equipArg || 'accessory' in equipArg || 'familiar' in equipArg)
  ) {
    weapon = equipArg.weapon || null;
    armor = equipArg.armor || null;
    accessory = equipArg.accessory || null;
    familiar = equipArg.familiar || null;
  } else {
    weapon = equipArg;
  }

  const isUnarmed = !weapon;
  weapon = weapon || {
    name: '素手',
    type: 'sword',
    rarity: 'common',
    atk: 1,
    mag: 0,
    hit: 0,
    crit: 0,
    traits: []
  };
  const weaponType = WEAPON_TYPES[weapon.type] || WEAPON_TYPES.sword;
  const traitFx = getWeaponTraitEffects([weapon, armor, accessory, familiar]);
  const rawFamBonus = familiar?.combatBonus || {};
  const famBonus = {};
  for (const [k, v] of Object.entries(rawFamBonus)) {
    famBonus[k] = typeof v === 'number' ? Math.round(v * famMult) : v;
  }

  const effWeapon = isUnarmed ? { atk: weapon.atk || 0, mag: weapon.mag || 0 } : getEffectiveEquipStats(weapon);
  const effArmor = getEffectiveEquipStats(armor);
  const effAccessory = getEffectiveEquipStats(accessory);

  const wpnAtk = isUnarmed ? effWeapon.atk : Math.round(effWeapon.atk * equipMult);
  const wpnMag = isUnarmed ? effWeapon.mag : Math.round(effWeapon.mag * equipMult);
  const armHp = effArmor.hp ? Math.round(effArmor.hp * equipMult) : 0;
  const armMp = effArmor.mp ? Math.round(effArmor.mp * equipMult) : 0;
  const armDef = effArmor.def ? Math.round(effArmor.def * equipMult) : 0;
  const armRes = effArmor.res ? Math.round(effArmor.res * equipMult) : 0;

  // 閾値ボーナスの計算（竜人は固有特性で+1段階）
  const strTier = Math.floor(s.str / 20) + extraTier;
  const magTier = Math.floor(s.mag / 20) + extraTier;
  const defTier = Math.floor(s.def / 20) + extraTier;
  const resTier = Math.floor(s.res / 20) + extraTier;
  const spdTier = Math.floor(s.spd / 25) + extraTier;
  const sklTier = Math.floor(s.skl / 20) + extraTier;

  const physPenThreshold = s.skl >= 40 ? 5 + Math.floor((s.skl - 40) / 20) * 5 : 0;
  const magPenThreshold = s.mag >= 40 ? 5 + Math.floor((s.mag - 40) / 20) * 5 : 0;
  const counterThreshold = s.skl >= 60 ? 10 : s.skl >= 30 ? 5 : 0;

  const maxHp = Math.round(
    (s.hp * 5 + armHp + effAccessory.hp + (famBonus.hp || 0) + traitFx.hpBonus) *
      (1 + (raceFx.hpPct || 0) / 100)
  );
  const maxMp = Math.round(
    (s.mp * 2 + armMp + effAccessory.mp + (famBonus.mp || 0) + traitFx.mpBonus) *
      (1 + (raceFx.mpPct || 0) / 100)
  );
  const physAtk = Math.round(
    (s.str * 2.0 + wpnAtk + effAccessory.atk + (famBonus.atk || 0) + traitFx.atkBonus) *
      (1 + strTier * 0.05 + (raceFx.atkPct || 0) / 100)
  );
  const magAtk = Math.round(
    (s.mag * 2.0 + wpnMag + effAccessory.mag + (famBonus.mag || 0) + traitFx.magBonus) *
      (1 + magTier * 0.05 + (raceFx.magPct || 0) / 100)
  );
  const physDef = Math.round(
    (s.def * 1.5 + armDef + effAccessory.def + (famBonus.def || 0) + traitFx.defBonus + (raceFx.defBonus || 0)) *
      (1 + (raceFx.defPct || 0) / 100)
  );
  const magDef = Math.round(
    s.res * 1.5 + armRes + effAccessory.res + (famBonus.res || 0) + traitFx.resBonus + (raceFx.resBonus || 0)
  );

  const physDmgReductionPct = Math.round(
    defTier * 3 + (passives.physDmgRedBonus || 0) + (famBonus.physDmgRed || 0) + traitFx.physDmgRedBonus + (raceFx.physDmgRedBonus || 0)
  );
  const magDmgReductionPct = Math.round(
    resTier * 3 + (passives.magDmgRedBonus || 0) + (famBonus.magDmgRed || 0) + traitFx.magDmgRedBonus + (raceFx.magDmgRedBonus || 0)
  );

  const hitRate = Math.round(
    80 + s.skl * 1.5 + s.lck * 0.5 + (weapon.hit || 0) + (accessory?.hit || 0) + traitFx.hitBonus + (raceFx.hitBonus || 0)
  );
  const evaRate = Math.round(
    s.spd * 1.5 +
      s.lck * 0.5 +
      spdTier * 3 +
      (armor?.eva || 0) +
      (accessory?.eva || 0) +
      (famBonus.eva || 0) +
      (passives.evaBonus || 0) +
      traitFx.evaBonus +
      (raceFx.evaBonus || 0)
  );
  const followUpBonusPct = Math.round(
    spdTier * 5 + (passives.followUpBonus || 0) + (famBonus.followUp || 0) + traitFx.followUpBonus + (raceFx.followUpBonus || 0)
  );

  const critRateBase = Math.round(
    s.skl * 1.0 +
      s.lck * 0.5 +
      (weapon.crit || 0) +
      (accessory?.crit || 0) +
      (famBonus.crit || 0) +
      (passives.critBonus || 0) +
      traitFx.critBonus +
      (raceFx.critBonus || 0)
  );
  const critDmgPct = Math.round(
    150 + s.skl * 0.5 + sklTier * 10 + (passives.critDmgBonus || 0) + traitFx.critDmgBonus + (raceFx.critDmgBonus || 0)
  );

  const physPenPct = Math.round(
    physPenThreshold + (passives.physPenBonus || 0) + (famBonus.physPen || 0) + traitFx.physPen + (raceFx.physPenBonus || 0)
  );
  const magPenPct = Math.round(
    magPenThreshold + (passives.magPenBonus || 0) + (famBonus.magPen || 0) + traitFx.magPen + (raceFx.magPenBonus || 0)
  );

  const healMultiplierPct = Math.round(
    100 + s.mag * 1.0 + s.cha * 0.5 + (passives.healBonusPct || 0) + (famBonus.healBonus || 0) + traitFx.healBonus + (raceFx.healBonusPct || 0)
  );
  const counterRatePct = Math.round(
    counterThreshold + (passives.counterBonus || 0) + traitFx.counterBonus + (raceFx.counterBonus || 0)
  );
  const dropRatePct = Math.round(
    100 +
      s.lck * 0.5 +
      s.cha * 0.5 +
      (passives.dropRateBonus || 0) +
      (accessory?.dropBonus || 0) +
      (famBonus.dropBonus || 0) +
      traitFx.dropBonus +
      (raceFx.dropRateBonus || 0) +
      (race.innateDropBonus || 0)
  );

  const initiativeBonus = Math.round(
    (passives.initiativeBonus || 0) +
      (accessory?.initiativeBonus || 0) +
      (famBonus.initiativeBonus || 0) +
      traitFx.initiativeBonus +
      (raceFx.initiativeBonus || 0)
  );

  const skillChanceBonus = Math.round(
    (familiar?.skillChanceBonus || 0) * famMult +
      traitFx.skillChanceBonus +
      (raceFx.skillChanceBonus || 0)
  );
  const hateBonus = (passives.hateBonus || 0) + (raceFx.hateBonus || 0);

  const attackElement = resolveAttackElement(weapon, traitFx);

  return {
    maxHp,
    maxMp,
    physAtk,
    magAtk,
    physDef,
    magDef,
    physDmgReductionPct,
    magDmgReductionPct,
    hitRate,
    evaRate,
    followUpBonusPct,
    critRateBase,
    critDmgPct,
    physPenPct,
    magPenPct,
    healMultiplierPct,
    counterRatePct,
    dropRatePct,
    initiativeBonus,
    skillChanceBonus,
    hateBonus,
    raceFx,
    statusResistBonus: race.statusResistBonus || 0,
    firstTurnDmgPct: race.firstTurnDmgPct || 0,
    lifestealPct: traitFx.lifestealPct + (raceFx.lifestealPct || 0),
    attackElement,
    weapon,
    armor,
    accessory,
    familiar,
    weaponType,
    traitSnipeBackline: traitFx.snipeBackline,
    thresholds: {
      strTier,
      magTier,
      defTier,
      resTier,
      spdTier,
      sklTier,
      physPenThreshold,
      magPenThreshold,
      counterThreshold
    }
  };
}

/**
 * 武器の基礎属性と装備特性の付与属性から最終攻撃属性を解決する
 * 異なる基礎4属性が2つ以上揃った場合、複合属性へ自動昇華する
 */
export function resolveAttackElement(weapon, traitFx) {
  const candidates = [];
  if (weapon?.element && weapon.element !== 'none') {
    candidates.push(weapon.element);
  }
  if (traitFx && Array.isArray(traitFx.elements)) {
    for (const el of traitFx.elements) {
      if (el && el !== 'none') candidates.push(el);
    }
  }

  const baseElements = [];
  for (const el of candidates) {
    if (ELEMENTS[el]?.tier === 1 && !baseElements.includes(el)) {
      baseElements.push(el);
    }
  }

  if (baseElements.length >= 2) {
    const combo =
      ELEMENT_COMBINATIONS[`${baseElements[0]}+${baseElements[1]}`] ||
      ELEMENT_COMBINATIONS[`${baseElements[1]}+${baseElements[0]}`];
    if (combo) return combo;
  }

  if (weapon?.element && ELEMENTS[weapon.element]?.tier === 2) {
    return weapon.element;
  }

  if (baseElements.length === 1) {
    return baseElements[0];
  }

  return 'none';
}

/**
 * キャラクターの装備選定ロールを判定する
 */
export function getCharacterEquipRole(character) {
  const cls = CLASSES[character?.classId];
  const passives = cls?.passives || {};
  const allowedWeapons = cls?.allowedWeapons || [];
  const allowedArmors = getAllowedArmors(character?.classId);

  if (
    allowedWeapons.includes('staff') &&
    (allowedWeapons.length === 1 ||
      ((passives.healBonusPct || 0) >= 20 && (passives.magicDmgBonusPct || 0) < 20))
  ) {
    return 'healer';
  }
  if (
    allowedWeapons.includes('tome') &&
    (!allowedWeapons.some(w => ['sword', 'katana', 'lance', 'axe', 'bow'].includes(w)) ||
      (passives.magicDmgBonusPct || 0) > 0 ||
      (character?.baseStats?.mag || 0) > (character?.baseStats?.str || 0) * 1.15)
  ) {
    return 'mage';
  }
  if (
    allowedArmors.includes('heavy_armor') &&
    ((passives.hateBonus || 0) >= 15 || (passives.physDmgRedBonus || 0) >= 10)
  ) {
    return 'tank';
  }
  return 'physical';
}

/**
 * キャラクターとスロットに応じた装備のおすすめスコアを計算する
 */
export function scoreEquipmentForCharacter(character, slot, eq) {
  if (!eq) return -Infinity;
  const role = getCharacterEquipRole(character);
  const fx = getWeaponTraitEffects([eq]);
  const eff = getEffectiveEquipStats(eq);
  const rarityRank = { common: 1, uncommon: 2, rare: 3, epic: 4, legendary: 5, mythic: 6 };
  let score = 0;

  if (slot === 'weapon') {
    if (role === 'healer') {
      score =
        (eq.type === 'staff' ? 25 : 0) +
        eff.mag * 4 +
        fx.magBonus * 3.5 +
        fx.healBonus * 1.8 +
        fx.mpBonus * 0.8 +
        fx.skillChanceBonus * 1.5 +
        fx.evaBonus * 0.5;
    } else if (role === 'mage') {
      score =
        (eq.type === 'tome' ? 10 : 0) +
        eff.mag * 4.5 +
        fx.magBonus * 4 +
        fx.magPen * 1.8 +
        (eq.crit || 0) * 0.8 +
        fx.critBonus * 1.2 +
        (eq.hit || 0) * 0.5 +
        fx.hitBonus * 0.6 +
        fx.mpBonus * 0.8 +
        fx.skillChanceBonus * 1.5 +
        fx.followUpBonus * 1.0 +
        fx.lifestealPct * 0.8;
    } else if (role === 'tank') {
      score =
        eff.atk * 2.8 +
        fx.atkBonus * 2.5 +
        fx.counterBonus * 1.4 +
        fx.lifestealPct * 1.5 +
        fx.physPen * 1.0 +
        (eq.hit || 0) * 0.6 +
        fx.hitBonus * 0.6 +
        (eq.crit || 0) * 0.5 +
        fx.critBonus * 0.8 +
        fx.followUpBonus * 0.8 +
        fx.skillChanceBonus * 1.0;
    } else {
      score =
        eff.atk * 4.5 +
        fx.atkBonus * 4 +
        fx.physPen * 1.8 +
        (eq.crit || 0) * 1.2 +
        fx.critBonus * 1.4 +
        fx.critDmgBonus * 0.8 +
        (eq.hit || 0) * 0.6 +
        fx.hitBonus * 0.7 +
        fx.followUpBonus * 1.4 +
        fx.lifestealPct * 1.0 +
        fx.skillChanceBonus * 1.2 +
        (fx.snipeBackline ? 8 : 0);
    }
    score += fx.initiativeBonus * 0.4 + fx.dropBonus * 0.3 + fx.elements.length * 4;
  } else if (slot === 'armor') {
    if (role === 'tank') {
      score =
        eff.def * 4.0 +
        fx.defBonus * 3.5 +
        eff.res * 3.0 +
        fx.resBonus * 2.5 +
        eff.hp * 1.4 +
        fx.hpBonus * 1.4 +
        fx.physDmgRedBonus * 3.5 +
        fx.magDmgRedBonus * 2.5 +
        fx.counterBonus * 1.2 +
        (eq.eva || 0) * 0.6 +
        fx.evaBonus * 0.8 +
        fx.mpBonus * 0.4;
    } else if (role === 'healer' || role === 'mage') {
      score =
        eff.res * 3.2 +
        fx.resBonus * 2.8 +
        eff.mp * 2.0 +
        fx.mpBonus * 2.0 +
        eff.def * 2.2 +
        fx.defBonus * 2.0 +
        eff.hp * 1.0 +
        fx.hpBonus * 1.0 +
        (eq.eva || 0) * 1.2 +
        fx.evaBonus * 1.2 +
        fx.magDmgRedBonus * 2.2 +
        fx.physDmgRedBonus * 1.8 +
        fx.skillChanceBonus * 1.5 +
        fx.initiativeBonus * 0.6;
    } else {
      score =
        eff.def * 2.8 +
        fx.defBonus * 2.5 +
        eff.res * 2.2 +
        fx.resBonus * 2.0 +
        eff.hp * 1.1 +
        fx.hpBonus * 1.1 +
        (eq.eva || 0) * 1.6 +
        fx.evaBonus * 1.6 +
        fx.physDmgRedBonus * 2.2 +
        fx.magDmgRedBonus * 1.8 +
        fx.counterBonus * 0.8 +
        fx.skillChanceBonus * 1.2 +
        fx.initiativeBonus * 0.8;
    }
    score += fx.dropBonus * 0.3;
  } else if (slot === 'accessory') {
    if (role === 'healer') {
      score =
        eff.mag * 3.5 +
        fx.magBonus * 3.5 +
        fx.healBonus * 1.8 +
        eff.mp * 1.6 +
        fx.mpBonus * 1.6 +
        eff.hp * 0.8 +
        fx.hpBonus * 0.8 +
        eff.res * 2.0 +
        fx.resBonus * 2.0 +
        eff.def * 1.2 +
        fx.defBonus * 1.2 +
        (eq.eva || 0) * 0.8 +
        fx.evaBonus * 0.8 +
        fx.skillChanceBonus * 1.2;
    } else if (role === 'mage') {
      score =
        eff.mag * 4.2 +
        fx.magBonus * 4.0 +
        eff.mp * 1.5 +
        fx.mpBonus * 1.5 +
        (eq.crit || 0) * 0.9 +
        fx.critBonus * 1.1 +
        (eq.hit || 0) * 0.5 +
        fx.hitBonus * 0.6 +
        eff.res * 1.5 +
        fx.resBonus * 1.5 +
        eff.hp * 0.7 +
        fx.hpBonus * 0.7 +
        (eq.eva || 0) * 0.8 +
        fx.evaBonus * 0.8 +
        fx.skillChanceBonus * 1.4 +
        fx.followUpBonus * 0.8 +
        fx.initiativeBonus * 0.6;
    } else if (role === 'tank') {
      score =
        eff.hp * 1.4 +
        fx.hpBonus * 1.4 +
        eff.def * 3.5 +
        fx.defBonus * 3.2 +
        eff.res * 2.8 +
        fx.resBonus * 2.5 +
        fx.physDmgRedBonus * 3.0 +
        fx.magDmgRedBonus * 2.5 +
        eff.atk * 1.8 +
        fx.atkBonus * 1.8 +
        (eq.eva || 0) * 0.8 +
        fx.evaBonus * 0.8 +
        fx.initiativeBonus * 0.4;
    } else {
      score =
        eff.atk * 4.2 +
        fx.atkBonus * 4.0 +
        (eq.crit || 0) * 1.3 +
        fx.critBonus * 1.4 +
        (eq.hit || 0) * 0.7 +
        fx.hitBonus * 0.7 +
        (eq.eva || 0) * 1.1 +
        fx.evaBonus * 1.1 +
        fx.followUpBonus * 1.4 +
        eff.hp * 0.7 +
        fx.hpBonus * 0.7 +
        eff.def * 1.2 +
        fx.defBonus * 1.2 +
        eff.res * 1.0 +
        fx.resBonus * 1.0 +
        fx.skillChanceBonus * 1.2 +
        fx.initiativeBonus * 0.8;
    }
    score +=
      ((eq.dropBonus || 0) + fx.dropBonus) * 0.35 +
      ((eq.initiativeBonus || 0) + fx.initiativeBonus) * 0.3 +
      fx.elements.length * 3;
  }

  score += (rarityRank[eq.rarity] || 0) * 0.01;
  return score;
}
