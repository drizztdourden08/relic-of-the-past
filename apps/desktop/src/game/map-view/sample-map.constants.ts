/* @layer renderer-lib @kind constants */
import type { MapPose } from '@app/compounds/HudMap';
import type { MapFacts, MapSignGroup } from './map-view.type';

const SAMPLE_DUNGEON = 'eastern-palace';

const SAMPLE_ROOM = { here: 201, lastUnseen: 169 };

const SAMPLE_ENTRANCE = 8;

const SAMPLE_SPOT: MapPose = { x: 160, y: 308, turn: 0 };

const EVERY_SIGN: ReadonlySet<MapSignGroup> = new Set(['doors', 'caves', 'stairs', 'chests']);

const SAMPLE_FACTS: MapFacts = {
  save: { roomWord: (room) => (room >= SAMPLE_ROOM.lastUnseen ? 0xf : 0), areaFlags: () => 0, isScreenVisited: () => true, isSeen: () => true },
  itemsOf: () => ({ map: true, compass: true, bigKey: false }),
};

export { EVERY_SIGN, SAMPLE_DUNGEON, SAMPLE_ENTRANCE, SAMPLE_FACTS, SAMPLE_ROOM, SAMPLE_SPOT };
