/* @layer renderer-lib @kind logic */
import type { MapFacts } from './map-view.type';

const mapFactsNow = (): MapFacts => ({
  save: { roomWord: () => 0xf, areaFlags: () => 0, isScreenVisited: () => true, isSeen: () => true },
  itemsOf: () => ({ map: true, compass: true, bigKey: true }),
});

export { mapFactsNow };
