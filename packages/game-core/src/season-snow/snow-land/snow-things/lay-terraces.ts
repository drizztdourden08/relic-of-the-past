/* @layer bridge-wasm @kind logic */
import type { FoundObject } from '../../../shadow-casting/object-finding';
import { driftNoise } from '../drift-noise';
import type { SnowDraft } from '../snow-land.type';
import { valueAt } from '../value-at';
import { TERRACE } from './snow-things.constants';
import type { ThingWork } from './snow-things.type';

const isOpenWall = ({ light, width }: SnowDraft, x: number, floor: number): boolean => {
  for (let y = floor - TERRACE.wallFrom; y <= floor - TERRACE.wallTo; y += 1) if (y < 0 || valueAt(light, y * width + x) > TERRACE.wallLight) return false;
  return true;
};

const layTerraces = ({ draft, rules }: ThingWork, found: FoundObject): void => {
  const { width, height, home } = draft;
  for (const part of found.object.parts.filter(({ lift, outline }) => lift > 0 && outline === 'box')) {
    const floor = found.y + part.y + part.height;
    for (let x = Math.max(0, found.x + part.x + TERRACE.inset); x < Math.min(width, found.x + part.x + part.width - TERRACE.inset); x += 1) {
      if (!isOpenWall(draft, x, floor)) continue;
      const deep = TERRACE.rows - 1 + Math.round(driftNoise(x + home[0], floor, TERRACE.size, TERRACE.turn) * 2 - 1);
      for (let y = Math.max(0, floor - deep); y < Math.min(height, floor); y += 1) rules.lay(y * width + x, Math.min(TERRACE.depth, TERRACE.start + (y - floor + deep) * TERRACE.perRow));
    }
  }
};

export { layTerraces };
