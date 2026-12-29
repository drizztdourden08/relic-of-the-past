/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import { placeName } from '@app/game/record-text';
import type { StudioEntry, StudioRegion } from '../SpriteStudio.type';
import { byName } from './by-name';
import { regionOfScreen } from './region-of-screen';

const regionsOfEntries = (entries: readonly StudioEntry[]): StudioRegion[] => {
  const used = new Set(entries.flatMap(({ screens }) => screens.map(regionOfScreen)));
  return all('location').filter(({ id }) => used.has(id)).map((place) => ({ id: place.id, name: placeName(place) })).sort(byName);
};

export { regionsOfEntries };
