/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { FULL_MARK, TINT_CHANNELS } from './height-scene.constants';

const writeTint = ({ tint }: SceneDraft, place: PartPlace, cell: number): void => {
  if (!tint) return;
  for (const [channel, value] of place.tint.entries()) tint[cell * TINT_CHANNELS + channel] = value * FULL_MARK;
};

export { writeTint };
