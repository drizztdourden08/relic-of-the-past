/* @layer bridge-wasm @kind logic */
import type { ShadowPart } from '../../shadow-casting-types';
import { FOOT_ROWS, LARGEST_FOOTED } from './height-scene.constants';
import type { ObjectSize, PartPlace, SceneDraft } from './height-scene.type';
import { markFeet } from './mark-feet';
import { partColumns } from './part-columns';

const hasFeet = ({ shape, lift, gap = 0 }: ShadowPart, { cols, rows }: ObjectSize): boolean =>
  lift === 0 && gap === 0 && shape !== 'flat' && shape !== 'roof' && cols <= LARGEST_FOOTED.cols && rows <= LARGEST_FOOTED.rows;

const partFeet = ({ feet, width }: SceneDraft, place: PartPlace, size: ObjectSize): void => {
  if (!hasFeet(place.part, size)) return;
  const columns = partColumns(place), lowest = columns.reduce((most, { bottom }) => Math.max(most, bottom), 0);
  const highest = place.part.shape === 'round' || place.part.shape === 'stepped' ? 0 : lowest - FOOT_ROWS;
  for (const { x, bottom } of columns) if (bottom >= highest) markFeet(feet, width, { x, bottom });
};

export { partFeet };
