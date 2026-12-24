/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import { exitDuration } from './exit-duration';
import type { Ghost } from './hud-node-motion.type';

const scheduleGhostRemoval = (
  placed: PlacedNode,
  setGhosts: (update: (prev: readonly Ghost[]) => readonly Ghost[]) => void,
): void => {
  setTimeout(() => setGhosts((prev) => prev.filter((g) => g.placed !== placed)), exitDuration(placed));
};

export { scheduleGhostRemoval };
