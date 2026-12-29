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
  grid?: Paint;
  glow?: Paint;
  door?: Paint;
  key?: Paint;
  bigKey?: Paint;
  slat?: Paint;
}

type HudMapSignName =
  | 'door' | 'way-in' | 'hole' | 'warp' | 'stairs' | 'chest' | 'chest-open' | 'big-chest' | 'big-chest-open'
  | 'small-key-door' | 'big-key-door' | 'boss';

interface HudMapSignSpec { type: 'map-sign'; sign: HudMapSignName; mark: Paint; markEdge: Paint }

export type { HudMapSight, HudMapSignName, HudMapSignSpec, HudMapSpec };
