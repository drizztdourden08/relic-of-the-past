/* @layer shared-game @kind logic */
import type { CheckId } from '@rotp/game-data';
import { createRng } from '../../rng';
import { drawRange } from '../setting-pattern';
import { SHARE_STEP } from './check-scopes.constants';
import { sharedCountOf } from './shared-count-of';
import type { CheckGroup, ScopeSetting } from './check-scopes.type';

const keptOfGroup = (stream: string, { checks }: CheckGroup, { way, share }: ScopeSetting, own: ReadonlySet<string>): readonly CheckId[] => {
  if (way === 'original') return checks;
  if (way === 'chosen') return checks.filter((check) => !own.has(check));
  if (way !== 'by-seed') return [];
  const rng = createRng(stream);
  const open = sharedCountOf(checks.length, drawRange(rng, share, SHARE_STEP));
  return rng.shuffle([...checks]).slice(open);
};

export { keptOfGroup };
