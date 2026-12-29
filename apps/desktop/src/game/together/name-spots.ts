/* @layer bridge-wasm @kind logic */
import type { OtherPlayer } from '@rotp/play-together';

interface NameSpot {
  x: number;
  y: number;
}

const spots = new Map<string, NameSpot>();

const setNameSpots = (players: readonly OtherPlayer[]): void => {
  spots.clear();
  for (const { id, pose } of players) spots.set(id, { x: pose.x, y: pose.y });
};

/** Where player |id| stands in the world in this frame. Read once a frame, so it is no React state. */
const nameSpot = (id: string): NameSpot | undefined => spots.get(id);

export { nameSpot, setNameSpots };
