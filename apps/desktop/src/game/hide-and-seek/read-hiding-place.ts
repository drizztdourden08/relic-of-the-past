/* @layer bridge-wasm @kind logic */
import { getModule, readGameState } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { PlaceKind, Spot } from '@rotp/play-modes';
import { NO_PALACE } from '@rotp/play-together';
import type { Pose } from '@rotp/play-together';
import { readLiveScreen } from '@app/mcp-tools/hand-play/read-live-screen';
import type { ReadPlace } from './read-hiding-place.type';

const kindOf = ({ place }: Spot, palace: number): PlaceKind => {
  if (place.world !== 'indoors') return place.world;
  return palace === NO_PALACE ? 'houses' : 'dungeons';
};

const hasOpenWay = (core: DevCore): boolean => {
  try {
    return readLiveScreen(core).quarters.some(({ screen }) => screen.exits.some(({ state }) => state === 'open'));
  } catch {
    return true;
  }
};

const readHidingPlace = (pose: Pose, spot: Spot): ReadPlace | null => {
  const core = getModule();
  if (!core) return null;
  const { screenId } = readGameState(core);
  const region = all('screen').find(({ id }) => id === screenId)?.locationId ?? null;
  return { spot: { place: spot.place, kind: kindOf(spot, pose.palace), region }, screenId, hasWay: hasOpenWay(core) };
};

export { readHidingPlace };
