/* @layer shared-game @kind types */
import type { LogicTrickId } from '../../../tricks/trick-logic.type';
import type { Rule } from '../../../world.type';

interface TrickWay {
  trick: LogicTrickId;
  kind: 'exit' | 'location';
  target: string;
  needs: Rule;
}

export type { TrickWay };
