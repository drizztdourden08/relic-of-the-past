/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId, AtlasWay } from '@rotp/game-data/world-atlas';
import { AREA_PREFIX } from './atlas-moves.constants';
import type { AtlasPlaces, DoorPairs } from './atlas-moves.type';

const doorPairs = (places: AtlasPlaces): DoorPairs => {
  const [ways, backs] = [new Map<string, AtlasWay>(), new Map<string, AtlasWay>()];
  const into = new Map<AtlasPlaceId, AtlasPlaceId[]>();
  places.forEach((record, from) => {
    for (const way of record.ways) {
      if (way.entrance === undefined) continue;
      const isOutside = from.startsWith(AREA_PREFIX);
      (isOutside ? ways : backs).set(`${way.entrance}|${isOutside ? from : way.to}`, way);
      if (isOutside) into.set(way.to, [...into.get(way.to) ?? [], from]);
    }
  });
  const of: DoorPairs['of'] = ({ entrance, area }) => {
    const key = `${entrance}|${AREA_PREFIX}${area}`;
    const [way, back] = [ways.get(key), backs.get(key)];
    return way && back ? { way, back } : undefined;
  };
  return { of, into };
};

export { doorPairs };
