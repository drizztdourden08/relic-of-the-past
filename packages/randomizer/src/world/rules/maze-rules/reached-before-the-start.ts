/* @layer shared-game @kind logic */
import { allOf, anyOf, canReach, exitRule } from '../combinators';
import { MAZE_CLIP, MAZE_REGION } from './maze-rules.constants';
import type { Rule, World } from '../../world.type';

const reachedBeforeTheStart = (world: World): Rule => anyOf(...[...world.regions.values()]
  .flatMap(({ exits }) => exits.filter(({ name, target }) => target === MAZE_REGION && name !== MAZE_CLIP))
  .map(({ name, source }) => allOf(canReach(source), exitRule(name))));

export { reachedBeforeTheStart };
