/* @layer renderer-lib @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import { PRIZE_LOCATIONS } from '@rotp/randomizer';
import type { UntoldPrizesInputs } from './use-tracker-data.type';
import { FIRST_PALACE_BIT, NO_CHECKS } from './use-tracker-data.constants';

const hasCompass = (compasses: number, dungeonId: string): boolean => {
  const palace = getDungeon(dungeonId).gameId.palaceIndex;
  return palace !== undefined && (compasses & (FIRST_PALACE_BIT >> (palace / 2))) !== 0;
};

const untoldPrizesOf = ({ placement, compasses, opened }: UntoldPrizesInputs): ReadonlySet<string> => {
  if (placement?.stats.shufflePrizes !== true) return NO_CHECKS;
  const told = new Set(placement.stats.keptLocations);
  return new Set([...PRIZE_LOCATIONS].filter((location) => !told.has(location)).filter((location) => {
    const { id, dungeonId } = getCheck(location);
    return !opened.has(id) && !(dungeonId !== undefined && hasCompass(compasses, dungeonId));
  }));
};

export { untoldPrizesOf };
