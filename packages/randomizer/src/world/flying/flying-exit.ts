/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';

const flyingExit = {
  cross: 'Flight to the Dark World',
  call: (from: RegionId): string => `Dark World Bird Call (${from})`,
  land: (landing: number): string => `Dark World Landing ${landing}`,
} as const;

export { flyingExit };
