/* @layer shared-game @kind types */
import type { CheckId } from '@rotp/game-data';
import type { LogicTrickId } from '../../../tricks/trick-logic.type';
import type { Rule } from '../../../world.type';

interface TrickWay {
  trick: LogicTrickId;
  kind: 'exit' | 'location';
  target: string;
  needs: Rule;
}

interface TrickLimit {
  trick: LogicTrickId;
  target: CheckId;
  mode: 'set' | 'add';
  rule: Rule;
}

export type { TrickLimit, TrickWay };
