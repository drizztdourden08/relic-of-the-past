/* @layer bridge-wasm @kind logic */
import { HALF_TILE } from './room-scene.constants';
import type { RoomFloors } from './room-scene.type';

const withoutThinRails = ({ shown, below, isRail, isStair }: RoomFloors, covered: Uint8Array): RoomFloors => {
  const isThin = isRail.map((rail, cell) => rail && (covered[cell] ?? 0) < HALF_TILE);
  return {
    isStair,
    isRail: isRail.map((rail, cell) => rail && !isThin[cell]),
    shown: shown.map((level, cell) => (isThin[cell] ? below[cell] ?? null : level)),
    below: below.map((level, cell) => (isThin[cell] ? null : level)),
  };
};

export { withoutThinRails };
