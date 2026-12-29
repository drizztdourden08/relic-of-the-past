/* @layer shared-game @kind types */
import type { Rule } from '../../../world.type';

interface TrickWay {
  trick: string;
  kind: 'exit' | 'location';
  target: string;
  needs: Rule;
}

export type { TrickWay };
