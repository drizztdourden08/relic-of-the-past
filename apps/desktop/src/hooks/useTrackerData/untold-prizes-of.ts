/* @layer renderer-lib @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import { PRIZE_LOCATIONS } from '@rotp/randomizer';
import type { UntoldPrizesInputs } from './use-tracker-data.type';
import { FIRST_PALACE_BIT, NO_CHECKS } from './use-tracker-data.constants';

const hasCompass = (compasses: number, dungeonId: string): boolean => {
  const palace = getDungeon(dungeonId).gameId.palaceIndex;
  return palace !== undefined && (compasses & (FIRST_PALACE_BIT >> (palace / 2))) !== 0;
};

/** Shuffled dungeon prizes the player has neither taken nor learned of from the compass, as on the world map. */
const untoldPrizesOf = ({ placement, compasses, opened }: UntoldPrizesInputs): ReadonlySet<string> => {
  if (placement?.stats.shufflePrizes !== true) return NO_CHECKS;
  return new Set([...PRIZE_LOCATIONS].filter((location) => {
    const { id, dungeonId } = getCheck(location);
    return !opened.has(id) && !(dungeonId !== undefined && hasCompass(compasses, dungeonId));
  }));
};

export { untoldPrizesOf };
