/* @layer bridge-wasm @kind logic */
import { STAIR_ATTRIBUTE, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import type { GroundBase, SceneDraft } from '../../shadow-casting/height-scene';
import { GROUND, HIGHEST, SLOPE_SCALE } from './leaf-land.constants';
import type { LeafLand } from './leaf-land.type';

const groundOf = (draft: SceneDraft, faces: Float32Array | null, isStair: boolean, cell: number): number => {
  if (draft.water[cell]) return GROUND.water;
  if (isStair) return GROUND.open;
  if ((faces?.[cell] ?? 0) > 0) return GROUND.face;
  return (draft.footing[cell] ?? 0) > 0 ? GROUND.behind : GROUND.open;
};

const leafPlace = (draft: SceneDraft, base: GroundBase, { cols, attributes }: AreaPixels): Pick<LeafLand, 'solid' | 'over' | 'foot' | 'ground' | 'slope'> => {
  const { width, height } = draft, cells = width * height;
  const out = { solid: new Uint8Array(cells), over: new Uint8Array(cells), foot: new Uint16Array(cells), ground: new Uint8Array(cells), slope: new Int8Array(cells * 2) };
  const level = (value: number | undefined): number => Math.min(HIGHEST, Math.max(0, Math.ceil(value ?? 0)));
  for (let cell = 0; cell < cells; cell += 1) {
    const tile = Math.floor(cell / width / TILE_PX) * cols + Math.floor((cell % width) / TILE_PX), footing = draft.footing[cell] ?? 0;
    out.solid[cell] = level(draft.plan[cell]);
    out.over[cell] = Math.max(level(draft.plan[cell]), level(draft.hangTo[cell]));
    out.foot[cell] = footing > 0 ? Math.min(height - 1, Math.round(footing)) + 1 : 0;
    out.ground[cell] = groundOf(draft, base.faces, attributes[tile] === STAIR_ATTRIBUTE, cell);
    out.slope[cell * 2] = Math.round((base.normalX[cell] ?? 0) * SLOPE_SCALE);
    out.slope[cell * 2 + 1] = Math.round((base.normalY[cell] ?? 0) * SLOPE_SCALE);
  }
  return out;
};

export { leafPlace };
