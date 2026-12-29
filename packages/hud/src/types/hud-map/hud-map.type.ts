/* @layer shared-hud @kind types */
import type { Paint, Value } from '../hud-value';

type HudMapSight = 'around' | 'floor' | 'world';

interface HudMapSpec {
  type: 'map';
  view: HudMapSight;
  reach?: Value;
  sign?: Value;
  high: Paint;
  mid: Paint;
  low: Paint;
  step: Paint;
  unseen?: Paint;
  edge?: Paint;
  focus?: Paint;
  mark: Paint;
  markEdge: Paint;
  hero: Paint;
}

export type { HudMapSight, HudMapSpec };
