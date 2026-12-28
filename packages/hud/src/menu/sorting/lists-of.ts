/* @layer shared-hud @kind logic */
import { listsWithin } from './lists-within';
import type { HudList } from '../../types/hud-interact';
import type { HudContainer } from '../../types/hud-node';

const known = new WeakMap<HudContainer, readonly HudList[]>();

const listsOf = (root: HudContainer): readonly HudList[] => {
  const ready = known.get(root) ?? listsWithin(root);
  known.set(root, ready);
  return ready;
};

export { listsOf };
