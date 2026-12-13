import {
  DUNGEONS,
  DUNGEON_MODES,
  MONSTERS,
  THIEF_LINE_CLASSES,
  ITEMS,
  RARITIES
} from '../data/masterData.js';
import { calculateCombatStats } from './stats.js';
import { generateWeaponInstance, generateFamiliarInstance } from './loot.js';
import { createBattleSession, runBattleToEnd } from './battle.js';
import { store } from '../state/store.js';

const NODE_META = {
  battle: { type: 'battle', icon: '⚔️', title: '魔物との遭遇', desc: '通常の敵グループが待ち構えている。' },
  elite: { type: 'elite', icon: '💀', title: '強敵（エリート）', desc: '手強い敵だが経験値とドロップ率が高い。' },
  treasure: { type: 'treasure', icon: '💎', title: '宝箱 / 採掘', desc: '装備や財宝が眠っている（盗賊系がいると有利）。' },
  fountain: { type: 'fountain', icon: '⛲', title: '癒しの泉 / 野営', desc: 'HP・MPを回復するか、探索中の強化バフを得られる。' },
  event: { type: 'event', icon: '❓', title: '奇妙な出来事', desc: '選択次第でリスクとリターンが発生するイベント。' },
  boss: { type: 'boss', icon: '👑', title: '階層ボス', desc: 'この階層の主。撃破すれば次階層へ進めるか帰還できる。' }
};

const RANDOM_EVENTS = [
  {
    id: 'altar',
    title: '血塗られた祭壇',
    desc: '古びた祭壇が妖しく光っている。捧げ物をすれば力が得られそうだが…。',
    choices: [
      { id: 'blood', label: '血を捧げる（全員HP-20% / 攻撃バフ+20% & ドロップ率+20%）' },
      { id: 'pray', label: '静かに祈る（全員MP+20%回復）' },
      { id: 'ignore', label: '無視して先へ進む' }
    ]
  },
  {
    id: 'chest_trap',
    title: '封印された遺物箱',
    desc: '厳重に鍵のかかった箱を見つけた。無理にこじ開ければ罠が作動するかもしれない。',
    choices: [
      { id: 'open', label: '無理やり開ける（高レア装備チャンス / 罠でHP-25%の危険）' },
      { id: 'careful', label: '周囲を調べてゴールドだけ回収（+80G）' }
    ]
  }
];

/**
 * 無限の深淵回廊の階層別スケーリング倍率を算出する
 */
export function getEndlessFloorScale(floor = 1) {
  const f = Math.max(0, (floor || 1) - 1);
  return {
    hpMult: Number(Math.pow(1.24, f).toFixed(2)),
    atkMult: Number(Math.pow(1.13, f).toFixed(2)),
    defMult: Number(Math.pow(1.11, f).toFixed(2)),
    spdMult: Number((1 + f * 0.06).toFixed(2)),
    hitBonus: Math.round(f * 6),
    penPct: Math.min(55, Math.round(f * 2.5)),
    dmgRedPct: Math.min(50, Math.round(f * 2)),
    expMult: Number((1 + f * 0.35).toFixed(2)),
    goldMult: Number((1 + f * 0.35).toFixed(2)),
    rarityBonusAdd: Number(Math.min(2.0, f * 0.08).toFixed(2)),
    levelAdd: f * 5
  };
}

function buildFloorSteps(dungeon) {
  const steps = [];
  const totalSteps = dungeon.stepsPerFloor;
  const pool = ['battle', 'battle', 'elite', 'treasure', 'fountain', 'event'];

  for (let s = 0; s < totalSteps; s++) {
    if (s === totalSteps - 1) {
      steps.push([{ id: `n_${s}_boss`, ...NODE_META.boss }]);
    } else if (s === 0) {
      steps.push([
        { id: `n_${s}_0`, ...NODE_META.battle },
        { id: `n_${s}_1`, ...NODE_META.treasure }
      ]);
    } else {
      const count = Math.random() < 0.5 ? 2 : 3;
      const row = [];
      const used = new Set();
      for (let i = 0; i < count; i++) {
        let pick = pool[Math.floor(Math.random() * pool.length)];
        if (used.has(pick) && count <= 2) {
          pick = pick === 'battle' ? 'event' : 'battle';
        }
        used.add(pick);
        row.push({ id: `n_${s}_${i}`, ...NODE_META[pick] });
      }
      steps.push(row);
    }
  }
  return steps;
}

export class DungeonController {
  constructor() {
    this.run = null;
  }

  hasThiefInParty() {
    return store.getPartyCharacters().some(c => THIEF_LINE_CLASSES.includes(c.classId));
  }

  startDungeon(dungeonId, modeId = 'normal', startFloor = 1) {
    const dungeon = DUNGEONS.find(d => d.id === dungeonId);
    const party = store.getPartyCharacters();
    if (!dungeon || party.length === 0) {
      return { ok: false, reason: 'ダンジョンまたはパーティが無効です。' };
    }

    const mode = DUNGEON_MODES[modeId] || DUNGEON_MODES.normal;
    if (mode.costItemId && !store.consumeItem(mode.costItemId, mode.costQty || 1)) {
      return {
        ok: false,
        reason: `「${ITEMS[mode.costItemId]?.name || mode.costItemId}」が${mode.costQty || 1}個必要です。`
      };
    }

    const maxStart = dungeon.isEndless
      ? Math.floor((store.state.stats?.endlessBestFloor || 0) / 5) * 5 + 1
      : 1;
    const safeStartFloor = dungeon.isEndless
      ? Math.max(1, Math.min(maxStart, Number(startFloor) || 1))
      : 1;

    const partyHpMp = {};
    for (const c of party) {
      const cs = calculateCombatStats(c, store.getCharacterEquips(c));
      partyHpMp[c.id] = { hp: cs.maxHp, mp: cs.maxMp, maxHp: cs.maxHp, maxMp: cs.maxMp };
    }

    const modeTag = mode.badge ? ` [${mode.badge}]` : '';
    this.run = {
      dungeonId: dungeon.id,
      dungeonName: dungeon.name,
      isEndless: Boolean(dungeon.isEndless),
      modeId: mode.id,
      modeName: mode.name,
      modeBadge: mode.badge,
      floor: safeStartFloor,
      startFloor: safeStartFloor,
      clearedFloors: 0,
      totalFloors: dungeon.isEndless ? null : dungeon.totalFloors,
      stepIndex: 0,
      floorSteps: buildFloorSteps(dungeon),
      partyHpMp,
      buffs: { atkPct: 0, defPct: 0, dropPct: 0 },
      lootBag: { gold: 0, exp: 0, weapons: [], items: {}, starStones: 0, killCount: 0 },
      phase: 'map',
      activeNode: null,
      activeEvent: null,
      lastBattle: null,
      showBattleLog: false,
      logs: [`🏰 [${dungeon.name}${modeTag}] 第${safeStartFloor}階層へ突入した！`]
    };
    return { ok: true, run: this.run };
  }

  getDungeonDef() {
    if (!this.run) return null;
    return DUNGEONS.find(d => d.id === this.run.dungeonId) || null;
  }

  addLog(text) {
    if (!this.run) return;
    this.run.logs.unshift(text);
    if (this.run.logs.length > 30) this.run.logs.length = 30;
  }

  selectNode(nodeId) {
    if (!this.run || this.run.phase !== 'map') return;
    const currentRow = this.run.floorSteps[this.run.stepIndex] || [];
    const node = currentRow.find(n => n.id === nodeId);
    if (!node) return;

    this.run.activeNode = node;
    this.run.showBattleLog = false;

    if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
      this.run.phase = 'battle_prep';
      return;
    }

    if (node.type === 'treasure') {
      this.resolveTreasure();
      return;
    }

    if (node.type === 'fountain') {
      this.run.phase = 'event';
      this.run.activeEvent = {
        title: '癒しの泉 / 野営',
        desc: '清らかな泉が湧いている。休息をとるか、気合を入れて先へ進もう。',
        choices: [
          { id: 'heal_all', label: '泉で休む（生存メンバーのHP/MP 50%回復）' },
          { id: 'buff_atk', label: '戦いの祈り（探索中 攻撃+15%）' },
          { id: 'buff_def', label: '守りの祈り（探索中 防御+15%）' }
        ]
      };
      return;
    }

    if (node.type === 'event') {
      this.run.phase = 'event';
      const ev = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
      this.run.activeEvent = ev;
    }
  }

  resolveTreasure() {
    const dungeon = this.getDungeonDef();
    const mode = DUNGEON_MODES[this.run.modeId] || DUNGEON_MODES.normal;
    const hasThief = this.hasThiefInParty();
    const bonus = (dungeon?.rarityBonus || 0) + (mode.rarityBonusAdd || 0) + (hasThief ? 0.10 : 0);

    // 罠判定（盗賊がいれば完全回避）
    if (!hasThief && Math.random() < 0.25) {
      for (const hpMp of Object.values(this.run.partyHpMp)) {
        if (hpMp.hp > 1) {
          hpMp.hp = Math.max(1, Math.round(hpMp.hp * 0.85));
        }
      }
      this.addLog('💥 宝箱の罠が作動！ パーティ全員がHP15%ダメージを受けた！');
    } else if (hasThief) {
      this.addLog('🗝️ 盗賊系メンバーが華麗に罠を解除し、レア率を上げた！');
    }

    const pool = dungeon?.exclusiveLootIds || ['steel_sword', 'hunter_bow'];
    const tplId = pool[Math.floor(Math.random() * pool.length)];
    const wpn = generateWeaponInstance(tplId, { rarityBonus: bonus });
    const goldFound = Math.round((40 + this.run.floor * 30) * (mode.goldMult || 1));

    this.run.lootBag.gold += goldFound;
    if (store.shouldAutoSellEquip(wpn)) {
      const sellPrice = RARITIES[wpn.rarity]?.sellPrice || 20;
      this.run.lootBag.gold += sellPrice;
      this.addLog(
        `💎 宝箱の [${RARITIES[wpn.rarity]?.name}] ${wpn.name} を自動売却(+${sellPrice}G) ＆ ${goldFound}G を発見！`
      );
    } else {
      this.run.lootBag.weapons.push(wpn);
      this.addLog(`💎 宝箱から [${RARITIES[wpn.rarity]?.name}] ${wpn.name} と ${goldFound}G を発見！`);
    }

    this.advanceStep();
  }

  resolveEventChoice(choiceId) {
    if (!this.run || this.run.phase !== 'event') return;

    if (choiceId === 'heal_all') {
      for (const hpMp of Object.values(this.run.partyHpMp)) {
        if (hpMp.hp > 0) {
          hpMp.hp = Math.min(hpMp.maxHp, hpMp.hp + Math.round(hpMp.maxHp * 0.5));
          hpMp.mp = Math.min(hpMp.maxMp, hpMp.mp + Math.round(hpMp.maxMp * 0.5));
        }
      }
      this.addLog('⛲ 泉の恵みでパーティのHP・MPが50%回復した！');
    } else if (choiceId === 'buff_atk') {
      this.run.buffs.atkPct += 15;
      this.addLog('🔥 戦いの祈り！ ダンジョン内の攻撃力が +15% 上昇した！');
    } else if (choiceId === 'buff_def') {
      this.run.buffs.defPct += 15;
      this.addLog('🛡️ 守りの祈り！ ダンジョン内の防御力が +15% 上昇した！');
    } else if (choiceId === 'blood') {
      for (const hpMp of Object.values(this.run.partyHpMp)) {
        if (hpMp.hp > 1) hpMp.hp = Math.max(1, Math.round(hpMp.hp * 0.8));
      }
      this.run.buffs.atkPct += 20;
      this.run.buffs.dropPct += 20;
      this.addLog('🩸 祭壇に血を捧げた！ HP-20%の代償に攻撃+20%＆ドロップ+20%を得た！');
    } else if (choiceId === 'pray') {
      for (const hpMp of Object.values(this.run.partyHpMp)) {
        if (hpMp.hp > 0) hpMp.mp = Math.min(hpMp.maxMp, hpMp.mp + Math.round(hpMp.maxMp * 0.2));
      }
      this.addLog('✨ 静かな祈りでMPが20%回復した。');
    } else if (choiceId === 'open') {
      const hasThief = this.hasThiefInParty();
      if (!hasThief && Math.random() < 0.45) {
        for (const hpMp of Object.values(this.run.partyHpMp)) {
          if (hpMp.hp > 1) hpMp.hp = Math.max(1, Math.round(hpMp.hp * 0.75));
        }
        this.addLog('💥 遺物箱の呪いでHPが25%減少した…');
      } else {
        const dungeon = this.getDungeonDef();
        const mode = DUNGEON_MODES[this.run.modeId] || DUNGEON_MODES.normal;
        const pool = dungeon?.exclusiveLootIds || ['steel_sword'];
        const tplId = pool[Math.floor(Math.random() * pool.length)];
        const wpn = generateWeaponInstance(tplId, {
          rarityBonus: (dungeon?.rarityBonus || 0) + (mode.rarityBonusAdd || 0) + 0.15
        });
        if (store.shouldAutoSellEquip(wpn)) {
          const sellPrice = RARITIES[wpn.rarity]?.sellPrice || 20;
          this.run.lootBag.gold += sellPrice;
          this.addLog(`✨ 遺物箱の [${RARITIES[wpn.rarity]?.name}] ${wpn.name} を自動売却 (+${sellPrice}G)`);
        } else {
          this.run.lootBag.weapons.push(wpn);
          this.addLog(`✨ 遺物箱から [${RARITIES[wpn.rarity]?.name}] ${wpn.name} を獲得！`);
        }
      }
    } else if (choiceId === 'careful') {
      this.run.lootBag.gold += 80;
      this.addLog('💰 周囲から 80G を回収して先へ進んだ。');
    } else {
      this.addLog('🚶 何もせず先へ進んだ。');
    }

    this.run.activeEvent = null;
    this.advanceStep();
  }

  startNodeBattle() {
    if (!this.run || this.run.phase !== 'battle_prep') return;
    const dungeon = this.getDungeonDef();
    const mode = DUNGEON_MODES[this.run.modeId] || DUNGEON_MODES.normal;
    const party = store.getPartyCharacters();
    const nodeType = this.run.activeNode?.type;
    const endlessScale = dungeon.isEndless ? getEndlessFloorScale(this.run.floor) : null;

    let normalPool = dungeon.normalEncounters;
    let elitePool = dungeon.eliteEncounters;
    let bossPool = [dungeon.bossEncounter];
    if (dungeon.isEndless && Array.isArray(dungeon.endlessTiers) && dungeon.endlessTiers.length > 0) {
      const tier = [...dungeon.endlessTiers]
        .sort((a, b) => (b.minFloor || 1) - (a.minFloor || 1))
        .find(t => (t.minFloor || 1) <= this.run.floor) || dungeon.endlessTiers[0];
      if (tier?.normal?.length) normalPool = tier.normal;
      if (tier?.elite?.length) elitePool = tier.elite;
      if (tier?.bosses?.length) bossPool = tier.bosses;
    }

    let encounter = normalPool[0];
    let rarityBonus =
      (dungeon.rarityBonus || 0) +
      (mode.rarityBonusAdd || 0) +
      (endlessScale?.rarityBonusAdd || 0);

    if (nodeType === 'boss') {
      const pickedBoss = bossPool[Math.floor(Math.random() * bossPool.length)] || dungeon.bossEncounter;
      encounter = [...pickedBoss];
      rarityBonus += 0.15;
      if (mode.bossExtraMonsterId && MONSTERS[mode.bossExtraMonsterId]) {
        encounter = [...encounter.slice(0, 3), mode.bossExtraMonsterId];
        this.addLog(
          `${mode.badge} 強敵「${MONSTERS[mode.bossExtraMonsterId].name}」がボス戦に乱入した！`
        );
      }
    } else if (nodeType === 'elite') {
      encounter = elitePool[Math.floor(Math.random() * elitePool.length)];
      rarityBonus += 0.08;
    } else {
      encounter = normalPool[Math.floor(Math.random() * normalPool.length)];
    }

    if (nodeType !== 'boss' && dungeon?.rareEnemyId) {
      const rareChance =
        (dungeon.rareEnemyChance || 0.06) +
        (nodeType === 'elite' ? 0.04 : 0) +
        (mode.rareEnemyAdd || 0) +
        store.getBlessingBonus('rare_enemy_boost');
      if (Math.random() < rareChance) {
        encounter = [dungeon.rareEnemyId, ...encounter];
        rarityBonus += 0.25;
        this.addLog(
          `✨ レアエネミー「${MONSTERS[dungeon.rareEnemyId]?.name || dungeon.rareEnemyId}」が乱入した！`
        );
      }
    }

    const session = createBattleSession(
      party,
      encounter,
      c => store.getCharacterEquips(c),
      rarityBonus + store.getBlessingBonus('rarity_boost'),
      {
        initialAllyHpMp: this.run.partyHpMp,
        partyBuffs: this.run.buffs,
        enemyScale: {
          hpMult: (mode.enemyHpMult || 1) * (endlessScale?.hpMult || 1),
          atkMult: (mode.enemyAtkMult || 1) * (endlessScale?.atkMult || 1),
          defMult: (mode.enemyDefMult || 1) * (endlessScale?.defMult || 1),
          spdMult: (mode.enemySpdMult || 1) * (endlessScale?.spdMult || 1),
          hitBonus: (mode.enemyHitBonus || 0) + (endlessScale?.hitBonus || 0),
          penPct: (mode.enemyPenPct || 0) + (endlessScale?.penPct || 0),
          dmgRedPct: (mode.enemyDmgRedPct || 0) + (endlessScale?.dmgRedPct || 0),
          expMult: (mode.expMult || 1) * (endlessScale?.expMult || 1),
          goldMult: (mode.goldMult || 1) * (endlessScale?.goldMult || 1),
          levelAdd: endlessScale?.levelAdd || 0,
          badge: dungeon.isEndless ? `${mode.badge ? `${mode.badge} ` : ''}∞${this.run.floor}F` : mode.badge,
          referenceBossId: encounter[0] || dungeon.bossEncounter[0]
        }
      }
    );

    runBattleToEnd(session);
    this.run.lastBattle = session;

    // 戦闘後のHP/MPをダンジョン状態へ反映
    for (const ally of session.allies) {
      if (this.run.partyHpMp[ally.sourceId]) {
        this.run.partyHpMp[ally.sourceId].hp = ally.hp;
        this.run.partyHpMp[ally.sourceId].mp = ally.mp;
      }
    }

    if (session.status === 'victory') {
      const rw = session.rewards;
      this.run.lootBag.gold += rw.gold;
      this.run.lootBag.exp += rw.exp;
      this.run.lootBag.starStones = (this.run.lootBag.starStones || 0) + (rw.starStones || 0);
      this.run.lootBag.killCount = (this.run.lootBag.killCount || 0) + (rw.killCount || 0);
      let autoSoldCount = 0;
      let autoSoldGold = 0;
      for (const wpn of rw.droppedWeapons || []) {
        if (store.shouldAutoSellEquip(wpn)) {
          const sellPrice = RARITIES[wpn.rarity]?.sellPrice || 20;
          this.run.lootBag.gold += sellPrice;
          autoSoldCount += 1;
          autoSoldGold += sellPrice;
          continue;
        }
        this.run.lootBag.weapons.push(wpn);
        if (wpn.slot === 'familiar') {
          this.addLog(`🐾 激レア！ 使い魔「${wpn.name}」を獲得！（バッグへ追加）`);
        }
      }
      if (autoSoldCount > 0) {
        this.addLog(`💰 不要装備${autoSoldCount}個を自動売却 (+${autoSoldGold}G)`);
      }
      for (const itemId of rw.droppedItems || []) {
        this.run.lootBag.items[itemId] = (this.run.lootBag.items[itemId] || 0) + 1;
      }
      if (
        this.run.activeNode?.type === 'boss' &&
        dungeon?.familiarPool?.length > 0
      ) {
        const dropRate = this.run.isEndless
          ? (dungeon.familiarDropRate || 0.08) * (this.run.floor % 5 === 0 ? 1.8 : 0.7)
          : (dungeon.familiarDropRate || 0.06) *
            (this.run.floor >= this.run.totalFloors ? 1.5 : 1.0);
        if (Math.random() < dropRate) {
          const tplId =
            this.run.isEndless &&
            this.run.floor >= 5 &&
            dungeon.familiarPool.includes('eternity_ouroboros') &&
            Math.random() < 0.5
              ? 'eternity_ouroboros'
              : dungeon.familiarPool[Math.floor(Math.random() * dungeon.familiarPool.length)];
          const fam = generateFamiliarInstance(tplId);
          this.run.lootBag.weapons.push(fam);
          this.addLog(`🐾 希少な使い魔「${fam.name}」が仲間になりたそうにこちらを見ている！（バッグへ追加）`);
        }
      }
      if (this.run.isEndless && this.run.activeNode?.type === 'boss') {
        this.run.clearedFloors = (this.run.clearedFloors || 0) + 1;
        const isMilestone = this.run.floor % 5 === 0;
        const floorStones =
          Math.round((4 + Math.floor(this.run.floor * 0.8)) * (mode.stoneMult || 1)) +
          (isMilestone ? 10 : 0);
        this.run.lootBag.starStones = (this.run.lootBag.starStones || 0) + floorStones;
        this.addLog(`💠 第${this.run.floor}階層踏破報酬：星屑の輝石×${floorStones}（バッグへ追加）`);
        if (isMilestone && dungeon?.exclusiveLootIds?.length > 0) {
          const tplId =
            dungeon.exclusiveLootIds[Math.floor(Math.random() * dungeon.exclusiveLootIds.length)];
          const bonusWpn = generateWeaponInstance(tplId, {
            rarityBonus: rarityBonus + store.getBlessingBonus('rarity_boost') + 0.35
          });
          if (store.shouldAutoSellEquip(bonusWpn)) {
            const sellPrice = RARITIES[bonusWpn.rarity]?.sellPrice || 20;
            this.run.lootBag.gold += sellPrice;
            this.addLog(
              `🌟 5階層突破報酬 [${RARITIES[bonusWpn.rarity]?.name}] ${bonusWpn.name} を自動売却 (+${sellPrice}G)`
            );
          } else {
            this.run.lootBag.weapons.push(bonusWpn);
            this.addLog(`🌟 5階層突破報酬！ [${RARITIES[bonusWpn.rarity]?.name}] ${bonusWpn.name} を獲得！`);
          }
        }
        const rec = store.recordEndlessFloor(this.run.floor);
        if (rec.isNewRecord) {
          this.addLog(`🏆 無限回廊 最高到達記録を更新！（第${this.run.floor}階層）`);
        }
        for (const hpMp of Object.values(this.run.partyHpMp)) {
          if (hpMp.hp > 0) {
            hpMp.hp = Math.min(hpMp.maxHp, hpMp.hp + Math.round(hpMp.maxHp * 0.25));
            hpMp.mp = Math.min(hpMp.maxMp, hpMp.mp + Math.round(hpMp.maxMp * 0.25));
          }
        }
        this.addLog('✨ 階層突破の加護で生存メンバーのHP/MPが25%回復！');
      }
      this.addLog(`⚔️ 勝利！ (未帰還戦利品: +${rw.gold}G / EXP+${rw.exp})`);
      this.run.phase = 'battle_result';
    } else {
      // 全滅時：未帰還アイテムの半分をロストして残りを持ち帰り終了
      this.handleDefeat();
    }
  }

  confirmBattleResult() {
    if (!this.run || this.run.phase !== 'battle_result') return;
    if (this.run.activeNode?.type === 'boss') {
      if (!this.run.isEndless && this.run.floor >= this.run.totalFloors) {
        this.run.phase = 'dungeon_clear';
      } else {
        this.run.phase = 'floor_clear';
      }
    } else {
      this.advanceStep();
    }
  }

  advanceStep() {
    this.run.stepIndex += 1;
    this.run.activeNode = null;
    this.run.phase = 'map';
  }

  proceedNextFloor() {
    if (!this.run) return;
    const dungeon = this.getDungeonDef();
    this.run.floor += 1;
    this.run.stepIndex = 0;
    this.run.floorSteps = buildFloorSteps(dungeon);
    this.run.activeNode = null;
    this.run.phase = 'map';
    this.addLog(`⬇️ 第${this.run.floor}階層へ降りた！`);
  }

  retreatWithLoot() {
    if (!this.run) return null;
    const isFullClear = this.run.phase === 'dungeon_clear';
    const isDefeat = this.run.phase === 'defeat';
    const isEndlessSuccess = Boolean(this.run.isEndless && (this.run.clearedFloors || 0) > 0 && !isDefeat);
    const dungeon = this.getDungeonDef();
    const bag = this.run.lootBag;
    const rewardObj = {
      gold: bag.gold,
      exp: bag.exp,
      droppedWeapons: bag.weapons,
      droppedItems: Object.entries(bag.items).flatMap(([id, cnt]) => Array(cnt).fill(id)),
      starStones: bag.starStones || 0,
      killCount: bag.killCount || 0
    };
    const { messages, levelUps } = store.applyBattleRewards(rewardObj);
    let allMsgs = [...messages];
    let allEvents = [...levelUps];

    if (isFullClear || isEndlessSuccess) {
      const mode = DUNGEON_MODES[this.run.modeId] || DUNGEON_MODES.normal;
      store.recordDungeonClear(dungeon?.id);
      const endlessBonusMult = isEndlessSuccess
        ? 1 + Math.min(this.run.clearedFloors - 1, 8) * 0.25
        : 1;
      const trainingChance =
        ((dungeon?.trainingChance ?? 0.01) + store.getBlessingBonus('training_boost')) *
        (mode.trainingMult || 1) *
        endlessBonusMult;
      const training = store.applyDungeonTraining(trainingChance);
      allMsgs.push(...training.messages);
      const awakenChance =
        ((dungeon?.growthAwakenChance ?? 0.005) + store.getBlessingBonus('growth_awaken_boost')) *
        (mode.awakenMult || 1) *
        endlessBonusMult;
      const minGain = Math.round(((dungeon?.growthAwakenMin ?? 0.1) + (mode.awakenGainAdd || 0)) * 10) / 10;
      const maxGain = Math.round(((dungeon?.growthAwakenMax ?? 0.5) + (mode.awakenGainAdd || 0)) * 10) / 10;
      const awaken = store.applyDungeonGrowthAwaken(awakenChance, minGain, maxGain);
      allMsgs.push(...awaken.messages);
      if (isFullClear) {
        const clearStones =
          Math.round((dungeon?.clearStarStones || 2) * (mode.stoneMult || 1)) + (mode.stoneBonus || 0);
        store.addStarStones(clearStones);
        allMsgs.push(`💠 ダンジョン踏破報酬：星屑の輝石×${clearStones} を獲得！`);
      } else {
        allMsgs.push(
          `♾️ 無限回廊 第${this.run.floor}階層まで踏破（今回${this.run.clearedFloors}階層突破）！`
        );
      }
      allEvents.push(...training.trainingEvents, ...awaken.awakenEvents);
    }

    this.run = null;
    return { rewardObj, msgs: allMsgs, levelUps: allEvents };
  }

  handleDefeat() {
    if (!this.run) return;
    const bag = this.run.lootBag;
    // 未帰還アイテムの一部（半分）をロスト
    bag.gold = Math.floor(bag.gold * 0.5);
    bag.exp = Math.floor(bag.exp * 0.5);
    bag.starStones = Math.floor((bag.starStones || 0) * 0.5);
    bag.weapons = bag.weapons.filter((_, idx) => idx % 2 === 0);
    for (const k of Object.keys(bag.items)) {
      bag.items[k] = Math.floor(bag.items[k] * 0.5);
    }
    this.run.phase = 'defeat';
    this.addLog('💀 全滅してしまった… 未帰還戦利品の一部を失った！');
    store.recordDefeat();
  }

  finishDefeatAndClaimRemaining() {
    return this.retreatWithLoot();
  }
}

export const dungeonCtrl = new DungeonController();
