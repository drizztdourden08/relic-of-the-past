/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { rasterMark } from './raster-mark';
import { rasterRound } from './raster-round';
import { rasterSolid } from './raster-solid';

const rasterPart = (draft: SceneDraft, place: PartPlace): void => {
  if (place.part.shape === 'flat') rasterMark(draft, place);
  else if (place.part.shape === 'round') rasterRound(draft, place);
  else rasterSolid(draft, place);
};

export { rasterPart };
