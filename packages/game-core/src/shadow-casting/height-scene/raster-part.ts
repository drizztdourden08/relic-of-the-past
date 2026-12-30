/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { rasterGrounded } from './raster-grounded';
import { rasterMark } from './raster-mark';
import { rasterRound } from './raster-round';
import { rasterSlab } from './raster-slab';
import { rasterSolid } from './raster-solid';
import { rasterStepped } from './raster-stepped';

const isHeldUp = ({ part: { gap = 0, lift } }: PartPlace): boolean => gap > 0 || lift > 0;

const rasterPart = (draft: SceneDraft, place: PartPlace): void => {
  if (place.part.shape === 'flat' && place.part.gap) rasterSlab(draft, place);
  else if (place.part.shape === 'flat') rasterMark(draft, place);
  else if (place.part.shape === 'round') (isHeldUp(place) ? rasterRound : rasterGrounded)(draft, place);
  else if (place.part.shape === 'stepped') rasterStepped(draft, place);
  else rasterSolid(draft, place);
};

export { rasterPart };
