/* @layer shared-game @kind constants */
import type { TrickLogicGroup } from './trick-logic.type';

const TRICK_LOGIC_GROUPS: readonly TrickLogicGroup[] = [
  { id: 'small', tricks: ['hover', 'bomb-jump'] },
  {
    id: 'overworld',
    tricks: ['desert-clip', 'ow-boots-clip', 'spectacle-clip', 'floating-clip', 'bumper-clip', 'turtle-clip', 'dmd'],
  },
];

export { TRICK_LOGIC_GROUPS };
