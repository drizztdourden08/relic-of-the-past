/* @layer bridge-wasm @kind logic */
import { riseAt } from './rise-at';
import { AIR, CLOUD_INKS, EARTH_KINDS, RISE_EDGE, THING_KINDS } from './snow-land.constants';
import type { SnowDraft } from './snow-land.type';
import { valueAt } from './value-at';

const isInAir = ({ air, entries, kinds, scene }: SnowDraft, cell: number, tile: number): boolean => {
  const what = air[tile], ink = valueAt(entries, cell), kind = valueAt(kinds, cell);
  if (what === AIR.gorge) return ink === 0 || !EARTH_KINDS.has(kind);
  if (!what || what >= AIR.ladder || Math.abs(riseAt(scene, cell)) > RISE_EDGE) return false;
  if (what === AIR.sky) return CLOUD_INKS.has(ink);
  return what === AIR.foot || THING_KINDS.has(kind);
};

export { isInAir };
