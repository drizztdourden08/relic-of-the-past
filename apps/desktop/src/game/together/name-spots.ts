/* @layer bridge-wasm @kind logic */
import type { OtherPlayer } from '@rotp/play-together';
import type { NameSpot } from './name-spots.type';

const spots = new Map<string, NameSpot>();

const setNameSpots = (players: readonly OtherPlayer[]): void => {
  spots.clear();
  for (const { id, pose } of players) spots.set(id, { x: pose.x, y: pose.y });
};

const nameSpot = (id: string): NameSpot | undefined => spots.get(id);

export { nameSpot, setNameSpots };
