/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import { LARGEST_FOOTED } from './height-scene.constants';
import type { PartPlace, SceneDraft } from './height-scene.type';
import { markFeet } from './mark-feet';
import { partColumns } from './part-columns';

const partFeet = ({ feet, width }: SceneDraft, place: PartPlace, { cols, rows }: Pick<ShadowObject, 'cols' | 'rows'>): void => {
  const { shape, lift, gap = 0 } = place.part;
  if (lift > 0 || gap > 0 || shape === 'flat' || shape === 'roof' || cols > LARGEST_FOOTED.cols || rows > LARGEST_FOOTED.rows) return;
  for (const { x, bottom } of partColumns(place)) markFeet(feet, width, { x, bottom });
};

export { partFeet };
