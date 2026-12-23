/* @layer renderer-app @kind logic */
import type { TeleportReport } from '@rotp/game-core';
import { overworldScreenOf } from '@rotp/navigation';

const screenKey = ({ indoors, index, world }: TeleportReport): string =>
  (indoors ? `room:${index}` : `area:${index}:${overworldScreenOf(world, index)}`);

export { screenKey };
