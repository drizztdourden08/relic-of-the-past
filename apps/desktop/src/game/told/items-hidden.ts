/* @layer renderer-lib @kind logic */
import type { RunContext } from '@rotp/game-data';
import type { TrackerTells } from '@rotp/randomizer';
import { hidesItems } from './hides-items';

const itemsHidden = (run: RunContext, tells: TrackerTells): RunContext => {
  if (!hidesItems(tells)) return run;
  const { placedItems: _items, foreignItems: _foreign, itemPictures: _pictures, spheres: _spheres, ...rest } = run;
  return { ...rest, hidesClosed: true, hidesItems: true, hidesPlaces: tells === 'counts' };
};

export { itemsHidden };
