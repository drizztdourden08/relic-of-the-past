/* @layer bridge-wasm @kind logic */
import { sameWords } from '../shadow-casting/live-scene/same-words';
import type { KnownLand, LandOrder } from './land-builder.type';
import { samePictures } from './same-pictures';

const besideOf = (beside: LandOrder['beside']): string => (beside ? `rim ${beside.map(({ area }) => area).join()}` : '');

const isSameOrder = (known: Pick<KnownLand, 'order' | 'pictures'> | null, { area, project, tiles, beside }: LandOrder): boolean =>
  known?.order.area === area && besideOf(known.order.beside) === besideOf(beside) && known.order.project === project && known.order.tiles.cols === tiles.cols
  && sameWords(known.order.tiles.words, tiles) && samePictures(known.pictures, tiles)
  && (known.order.tiles.corrected === null) === (tiles.corrected === null);

export { isSameOrder };
