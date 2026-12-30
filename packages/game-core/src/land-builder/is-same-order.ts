/* @layer bridge-wasm @kind logic */
import { sameWords } from '../shadow-casting/live-scene/same-words';
import type { LandOrder } from './land-builder.type';

const isSameOrder = (known: LandOrder | null, { area, project, tiles }: LandOrder): boolean =>
  known !== null && known.area === area && known.project === project && known.tiles.cols === tiles.cols && sameWords(known.tiles.words, tiles);

export { isSameOrder };
