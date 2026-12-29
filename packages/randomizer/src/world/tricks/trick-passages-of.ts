/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { TRICK_PASSAGES } from './trick-passages.constants';
import type { LogicTrickId, TrickPassage } from './trick-logic.type';

const trickPassagesOf = (tricks: readonly LogicTrickId[] | undefined, from: RegionId): readonly TrickPassage[] =>
  (tricks === undefined ? [] : TRICK_PASSAGES.filter((row) => row.from === from && tricks.includes(row.trick)));

export { trickPassagesOf };
