/* @layer renderer-hud @kind logic */
import type { HudMapSpec, Paint } from '@rotp/hud';
import type { MapLook } from '../../../../HudMap';
import { lineColor } from './line-color';

const colorOrNull = (paint: Paint | undefined): string | null => (paint === undefined ? null : lineColor(paint));

const mapLook = (spec: HudMapSpec): MapLook => ({
  high: lineColor(spec.high),
  mid: lineColor(spec.mid),
  low: lineColor(spec.low),
  step: lineColor(spec.step),
  unseen: lineColor(spec.unseen ?? spec.step),
  edge: colorOrNull(spec.edge),
  focus: colorOrNull(spec.focus),
  mark: lineColor(spec.mark),
  markEdge: lineColor(spec.markEdge),
  hero: lineColor(spec.hero),
  grid: colorOrNull(spec.grid),
  glow: colorOrNull(spec.glow),
  door: lineColor(spec.door ?? spec.mark),
  doorEdge: lineColor(spec.markEdge),
  key: lineColor(spec.key ?? spec.mark),
  bigKey: lineColor(spec.bigKey ?? spec.key ?? spec.mark),
  slat: lineColor(spec.slat ?? spec.mark),
});

export { mapLook };
