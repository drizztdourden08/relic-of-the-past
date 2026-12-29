/* @layer renderer-lib @kind logic */
import type { MapDoorway } from '@app/compounds/HudMap';
import { DOOR_RANKS, UNLOCKED_RANK } from './map-view.constants';
import { onePerSpot } from './one-per-spot';

const rankOf = ({ kind, isUnlocked }: MapDoorway): number => (isUnlocked ? UNLOCKED_RANK : DOOR_RANKS[kind]);

const onePerDoor = (doorways: readonly MapDoorway[]): MapDoorway[] => onePerSpot(doorways, rankOf);

export { onePerDoor };
