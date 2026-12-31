/* @layer shared-game @kind logic */
import { never } from '../combinators';
import { MAZE_CLIP, MAZE_CLIP_TRICK, MAZE_DOOR } from './maze-rules.constants';
import { reachedBeforeTheStart } from './reached-before-the-start';
import type { World } from '../../world.type';
import type { RuleEntry } from '../rule-entry.type';

const mazeRulesOf = (world: World): readonly RuleEntry[] => {
  const { tricks, minigames, entrances } = world.options;
  if (tricks?.includes(MAZE_CLIP_TRICK) !== true) return [];
  if (minigames?.mazeFindWaits === true) return [{ kind: 'exit', target: MAZE_CLIP, mode: 'set', rule: never }];
  return entrances === undefined ? [] : [{ kind: 'exit', target: MAZE_DOOR, mode: 'add', rule: reachedBeforeTheStart(world) }];
};

export { mazeRulesOf };
