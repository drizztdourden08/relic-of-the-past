/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfValues } from '../setting-pattern';
import { looksOf } from './looks-of';
import { TRAP_BLOCK } from './trap-block.constants';
import { SHARE_STEP, TAKE_STEP } from './trap-choices.constants';
import type { PartialOptionValues } from '../options.type';
import type { SeedTraps } from './traps.type';

const trapsOfSeed = (seed: string, values: PartialOptionValues): SeedTraps | undefined => {
  const { share, kinds, bees, seconds, take, look } = settingOfValues(TRAP_BLOCK, values).common;
  const drawn = drawRange(createRng(`${seed}:traps:share`), share, SHARE_STEP);
  if (drawn === 0 || Object.values(kinds).every((part) => part === 0)) return undefined;
  return {
    draw: seed,
    share: drawn,
    kinds,
    bees: drawRange(createRng(`${seed}:traps:bees`), bees),
    seconds: drawRange(createRng(`${seed}:traps:seconds`), seconds, SHARE_STEP),
    take: drawRange(createRng(`${seed}:traps:take`), take, TAKE_STEP),
    looks: looksOf(createRng(`${seed}:traps:looks`), look),
  };
};

export { trapsOfSeed };
