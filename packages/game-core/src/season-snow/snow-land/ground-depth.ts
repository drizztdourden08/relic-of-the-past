/* @layer bridge-wasm @kind logic */
import { KIND } from '../../hd-ground/ground-kinds/ground-kinds.constants';
import { driftNoise } from './drift-noise';
import { hillAt } from './hill-at';
import { COVERED, DRIFT, EAVES, GROUND, LEE } from './snow-depth.constants';
import { PLAN, SOIL, SURFACE, WALL } from './snow-land.constants';
import type { CellPlace, SnowDraft } from './snow-land.type';
import { softStep } from './soft-step';
import { riseAt } from './surface-at';
import { valueAt } from './value-at';

const PAVED_KINDS: ReadonlySet<number> = new Set([KIND.solid, KIND.none, KIND.shade]);

const soilOf = (kind: number): number => {
  if (kind === KIND.tall) return SOIL.tall;
  if (PAVED_KINDS.has(kind)) return SOIL.paved;
  return kind === KIND.dirt ? SOIL.dirt : SOIL.meadow;
};

const highAt = ({ width, height, scene }: SnowDraft, x: number, y: number): number => (x < 0 || y < 0 || x >= width || y >= height ? 0 : riseAt(scene, y * width + x));

const leeAt = (draft: SnowDraft, { x, y }: CellPlace): number => {
  let lee = 0;
  for (let step = 1; step <= LEE.steps; step += 1) {
    if (highAt(draft, x - step, y) > LEE.high || highAt(draft, x, y + step) - step > LEE.before) lee += 1;
    if (highAt(draft, x + step, y) > LEE.high) lee -= LEE.windward;
  }
  return Math.min(1, Math.max(0, lee / LEE.full));
};

const driftAt = (draft: SnowDraft, place: CellPlace): number => {
  const wall = valueAt(draft.walls, place.cell);
  if (wall >= WALL.far) return 0;
  const isUnderEaves = EAVES.rows.some((row) => highAt(draft, place.x, place.y - row) > EAVES.high);
  const heap = (DRIFT.least + leeAt(draft, place) * DRIFT.lee) * (DRIFT.wander + driftNoise(place.worldX, place.worldY, DRIFT.size, DRIFT.turn));
  return softStep(DRIFT.from, DRIFT.to, wall) * heap - (isUnderEaves ? EAVES.less : 0);
};

const groundDepth = (draft: SnowDraft, place: CellPlace): number => {
  const { scene, soils } = draft, { cell, worldX, worldY } = place, soil = soilOf(valueAt(draft.kinds, cell));
  soils[cell] = soil;
  const plain = (soil === SOIL.paved || soil === SOIL.dirt ? GROUND.worked : GROUND.meadow) + hillAt(place) * GROUND.hill, full = plain + driftAt(draft, place);
  const isCovered = valueAt(scene.plan, cell * PLAN.channels + PLAN.crownTop) > valueAt(scene.surface, cell * SURFACE.channels + SURFACE.height) + COVERED.gap;
  return isCovered ? full * (COVERED.share + COVERED.wander * driftNoise(worldX, worldY, COVERED.size, COVERED.turn)) : full;
};

export { groundDepth };
