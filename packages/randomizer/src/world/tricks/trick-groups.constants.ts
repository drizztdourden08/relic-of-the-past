/* @layer shared-game @kind constants */
import type { TrickLogicGroup } from './trick-logic.type';

const TRICK_LOGIC_GROUPS: readonly TrickLogicGroup[] = [
  { id: 'small', tricks: ['hover', 'bomb-jump'] },
  {
    id: 'overworld',
    tricks: ['desert-clip', 'ow-boots-clip', 'spectacle-clip', 'floating-clip', 'bumper-clip', 'turtle-clip', 'dmd', 'edge-door'],
  },
  { id: 'palaces', tricks: ['hera-clips'] },
  { id: 'bunny', tricks: ['bunny-revival', 'ow-superbunny', 'surf-state'] },
  { id: 'japanese', tricks: ['fairy-water'] },
];

export { TRICK_LOGIC_GROUPS };
