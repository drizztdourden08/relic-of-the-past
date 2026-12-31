/* @layer shared-game @kind types */
import type { RegionId } from '@rotp/game-data';
import type { RuleNode } from '../rule-node.type';
import type { World } from '../../world.type';

interface BottledFindWay {
  region: RegionId;
  needs: RuleNode;
  most?: number;
  stands?: (world: World) => boolean;
}

export type { BottledFindWay };
