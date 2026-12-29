/* @layer renderer-app @kind logic */
import type { TrackerArea } from '@rotp/stream-views';
import { AREA_ROOM, WIDE_LETTERS } from '../ChecksRoute.constants';
import type { AreaNeeds } from '../ChecksRoute.type';

const lettersOf = (name: string): number => name.length + (name.match(WIDE_LETTERS)?.length ?? 0);

const areaNeeds = (areas: readonly TrackerArea[]): AreaNeeds => {
  const longest = areas.reduce((most, { name }) => Math.max(most, lettersOf(name)), 0);
  return {
    width: Math.min(longest, AREA_ROOM.lineLetters) * AREA_ROOM.letter + AREA_ROOM.counts,
    row: longest > AREA_ROOM.lineLetters ? AREA_ROOM.tallRow : AREA_ROOM.row,
  };
};

export { areaNeeds };
