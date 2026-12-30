/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import { FOOT_ROWS, LARGEST_FOOTED } from './height-scene.constants';
import type { PartPlace, SceneDraft } from './height-scene.type';
import { markFeet } from './mark-feet';
import { partColumns } from './part-columns';

const partFeet = ({ feet, width }: SceneDraft, place: PartPlace, { cols, rows }: Pick<ShadowObject, 'cols' | 'rows'>): void => {
  const { shape, lift, gap = 0 } = place.part;
  if (lift > 0 || gap > 0 || shape === 'flat' || shape === 'roof' || cols > LARGEST_FOOTED.cols || rows > LARGEST_FOOTED.rows) return;
  const columns = partColumns(place), lowest = columns.reduce((most, { bottom }) => Math.max(most, bottom), 0);
  for (const { x, bottom } of columns) if (shape === 'round' || bottom >= lowest - FOOT_ROWS) markFeet(feet, width, { x, bottom });
};

export { partFeet };
