/* @layer shared-game @kind logic */
import { DEFAULT_ENEMY_COUNT } from '../derived-nodes/derived-nodes.constants';
import { byStrength, killToughNode } from '../fight-rules';
import { withOptional } from './with-optional';
import type { Rule } from '../../world.type';

const killStart = (enemies?: number): Rule =>
  byStrength('foes', withOptional('canKillStandardStart', enemies).node, killToughNode(enemies ?? DEFAULT_ENEMY_COUNT));

export { killStart };
