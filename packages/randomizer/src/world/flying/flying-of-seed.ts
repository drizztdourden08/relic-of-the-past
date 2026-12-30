/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfValues } from '../setting-pattern';
import { FLYING_BLOCK } from './flying-block.constants';
import { BOTH_LEVEL, ORIGINAL_LEVEL } from './flying-places.constants';
import { withMire } from './with-mire';
import type { PartialOptionValues } from '../options.type';
import type { Flying, FlyingSetting, FlyingWorld } from './flying.type';

const landingsOf = (seed: string, { offered, some, ...ticked }: FlyingSetting, world: FlyingWorld): readonly number[] => {
  const landings = ticked[world].map(Number);
  if (offered !== 'by-seed') return landings;
  const rng = createRng(`${seed}:flying:${world}`);
  const count = drawRange(rng, some);
  const left = [...landings];
  while (left.length > count) left.splice(rng.int(left.length), 1);
  return left;
};

const flyingOfSeed = (seed: string, values: PartialOptionValues): Flying | undefined => {
  const setting = settingOfValues(FLYING_BLOCK, values).common;
  const { level, been, crossing, pearl, dark } = setting;
  if (level === ORIGINAL_LEVEL || dark.length === 0) return undefined;
  return withMire({
    bothWorlds: level === BOTH_LEVEL,
    crossesOnceBeen: crossing === 'once-been',
    needsPearl: pearl === 'needed',
    rabbitCalls: pearl === 'rabbit',
    light: { landings: landingsOf(seed, setting, 'light'), onlyBeen: been === 'both' },
    dark: { landings: landingsOf(seed, setting, 'dark'), onlyBeen: been !== 'any' },
  });
};

export { flyingOfSeed };
