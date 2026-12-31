/* @layer renderer-app @kind logic */
import type { HandExit } from '@rotp/navigation';

const targetName = ({ target }: HandExit): string =>
  (target === null ? 'place behind this door' : `expected ${target.screenId ?? target.name ?? 'target'}`);

export { targetName };
