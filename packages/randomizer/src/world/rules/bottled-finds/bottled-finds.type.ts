/* @layer shared-game @kind types */
import type { RegionId } from '@rotp/game-data';
import type { RuleNode } from '../rule-node.type';

interface BottledFindWay {
  region: RegionId;
  needs: RuleNode;
  most?: number;
}

export type { BottledFindWay };
