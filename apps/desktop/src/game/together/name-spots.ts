/* @layer bridge-wasm @kind logic */
import type { OtherPlayer } from '@rotp/play-together';
import type { NameSpot } from './name-spots.type';

const createNameSpots = () => {
  const spots = new Map<string, NameSpot>();

  return {
    keep: (players: readonly OtherPlayer[]): void => {
      spots.clear();
      for (const { id, pose } of players) spots.set(id, { x: pose.x, y: pose.y });
    },
    find: (id: string): NameSpot | undefined => spots.get(id),
  };
};

const nameSpots = createNameSpots();

export { nameSpots };
