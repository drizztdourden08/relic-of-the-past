/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore, LiveSprite } from '@rotp/game-core';
import { BLIND_HITS, BLIND_PHASES, BOSS, FIGHT_RAM, UNMASKED_HEALTH } from './fight.constants';
import type { BossPhase } from './fight.type';

type PhaseReader = (core: DevCore, main: LiveSprite, parts: readonly LiveSprite[]) => BossPhase;

const countOf = (parts: readonly LiveSprite[], ...types: number[]): number =>
  parts.filter(({ type }) => types.includes(type)).length;

const ofTwo = (left: number, first: string, second: string): BossPhase =>
  (left > 0 ? { phase: 1, phases: 2, note: `${left} ${first}` } : { phase: 2, phases: 2, note: second });

const PHASES: Readonly<Record<number, PhaseReader>> = {
  [BOSS.blind]: (core, { slot }) => {
    const heads = devMemory.read(core, 'ram', FIGHT_RAM.blindHeads);
    if (heads >= BLIND_PHASES) return { phase: BLIND_PHASES, phases: BLIND_PHASES, hitsLeft: 0, note: 'beaten' };
    return {
      phase: heads + 1,
      phases: BLIND_PHASES,
      hitsLeft: BLIND_HITS - devMemory.read(core, 'ram', FIGHT_RAM.headHits + slot),
      note: 'hitsLeft are the hits on his head until it flies off; the last one ends the fight',
    };
  },
  [BOSS.agahnim]: () => ({ phase: 1, phases: 1, note: 'only his own ball of energy, sent back with the sword, hurts him' }),
  [BOSS.armos]: (_core, _main, parts) =>
    ofTwo(parts.length > 1 ? parts.length : 0, 'knights are left', 'the last knight jumps at Link'),
  [BOSS.arrghus]: (_core, _main, parts) =>
    ofTwo(countOf(parts, BOSS.arrghusPuff), 'puffs are left: pull them off with the hookshot', 'the body can be hit'),
  [BOSS.helmasaur]: (_core, { health }) =>
    ofTwo(Math.max(0, health - UNMASKED_HEALTH), 'blows of the hammer break the mask, or bombs', 'the jewel can be hit'),
  [BOSS.kholdstare]: (_core, _main, parts) =>
    ofTwo(countOf(parts, BOSS.kholdstareShell), 'shell of ice: fire melts it', 'the parts can be hit'),
  [BOSS.vitreous]: (_core, _main, parts) =>
    ofTwo(countOf(parts, BOSS.vitreousEye), 'small eyes are left', 'the big eye comes out'),
  [BOSS.trinexx]: (core, _main, parts) =>
    ofTwo(devMemory.read(core, 'ram', FIGHT_RAM.trinexxFinal) === 0
      ? countOf(parts, BOSS.trinexx, BOSS.trinexxFire, BOSS.trinexxIce) : 0, 'heads are left', 'the snake: hit its middle'),
};

const bossPhase = (core: DevCore, main: LiveSprite, parts: readonly LiveSprite[]): BossPhase | null =>
  PHASES[main.type]?.(core, main, parts) ?? null;

export { bossPhase };
