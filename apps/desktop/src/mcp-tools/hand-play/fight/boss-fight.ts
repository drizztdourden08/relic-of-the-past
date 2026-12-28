/* @layer renderer-app @kind logic */
import { devMemory, readLiveSprites } from '@rotp/game-core';
import type { DevCore, LiveSprite } from '@rotp/game-core';
import { spriteName } from '../sprite-name';
import { bossPhase } from './boss-phase';
import { BOSS, FIGHT_RAM } from './fight.constants';
import type { BossFight } from './fight.type';
import { hitCount } from './hit-count';

const MAIN_TYPES: readonly number[] = [BOSS.kholdstare, BOSS.trinexx, BOSS.arrghus, BOSS.vitreous, BOSS.helmasaur, BOSS.blind];

const mainOf = (core: DevCore, parts: readonly LiveSprite[]): LiveSprite | undefined =>
  parts.find(({ type, slot }) => MAIN_TYPES.includes(type)
    && (type !== BOSS.blind || devMemory.read(core, 'ram', FIGHT_RAM.part + slot) === 0)) ?? parts[0];

const bossFight = (core: DevCore): BossFight | null => {
  const parts = readLiveSprites(core).filter(({ boss, drop }) => boss && drop === null);
  const main = mainOf(core, parts);
  if (!main) return null;
  const phase = bossPhase(core, main, parts);
  return {
    boss: spriteName(main.type) ?? `boss 0x${main.type.toString(16)}`,
    ...phase,
    parts: parts.map((part) => ({
      slot: part.slot, name: spriteName(part.type), health: part.health, canBeHit: !part.immune,
      ...(phase?.hitsLeft === undefined ? hitCount(core, part) : { hits: null }),
    })),
  };
};

export { bossFight };
