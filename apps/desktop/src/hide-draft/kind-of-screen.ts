/* @layer renderer-app @kind logic */
import type { ScreenRecord } from '@rotp/game-data';
import type { PlaceKind } from '@rotp/play-modes';
import { SPECIAL_FROM } from './hide-draft.constants';

const kindOfScreen = ({ kind, world, gameId }: ScreenRecord): PlaceKind => {
  if (kind === 'dungeon') return 'dungeons';
  if (kind === 'interior') return 'houses';
  return (gameId.overworldIndex ?? 0) >= SPECIAL_FROM ? 'special' : world;
};

export { kindOfScreen };
