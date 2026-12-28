/* @layer renderer-app @kind logic */
import { killSparingBosses, readLiveSprites } from '@rotp/game-core';
import type { DevCore, LiveSprite } from '@rotp/game-core';
import { KILL_ROUND_FRAMES, KILL_ROUNDS } from './hand-play.constants';
import type { Pad } from './hand-play.type';
import { holdWhileTime } from './hold-while-time';

interface KillRounds {
  before: LiveSprite[];
  settled: number;
}

const isPrey = ({ hostile, asleep, boss }: LiveSprite): boolean => (hostile || asleep) && !boss;

const killRounds = async (core: DevCore, pad: Pad): Promise<KillRounds> => {
  const seen = new Map<number, LiveSprite>();
  let settled = 0;
  for (let round = 0; round < KILL_ROUNDS; round += 1) {
    const prey = readLiveSprites(core).filter(isPrey);
    prey.forEach((sprite) => seen.set(sprite.slot, sprite));
    if (prey.some(({ immune }) => !immune) || round === 0) killSparingBosses(core);
    settled += await holdWhileTime(pad, 0, KILL_ROUND_FRAMES);
  }
  return { before: [...seen.values()], settled };
};

export { killRounds };
