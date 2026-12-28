/* @layer renderer-app @kind logic */
import { getCheck, getLocation, getScreen } from '@rotp/game-data';
import type { CheckId, CheckRecord, ItemId } from '@rotp/game-data';
import type { StreamCard } from '@rotp/stream-views';
import { placeName } from '@app/game/record-text';
import type { CheckGroup, FoundCheck } from '../ChecksRoute.type';

const known = <T>(read: () => T): T | null => {
  try {
    return read();
  } catch {
    return null;
  }
};

const placeOf = (check: CheckRecord): string | null => {
  const { screenId } = check;
  if (screenId === undefined) return null;
  return known(() => placeName(getLocation(getScreen(screenId).locationId)));
};

const foundOf = ({ checkId, item, foreignItem }: StreamCard): FoundCheck[] => {
  const check = known(() => getCheck(checkId as CheckId));
  return check === null ? [] : [{ check, item: (item ?? undefined) as ItemId | undefined, foreignItem: foreignItem ?? undefined }];
};

const groupChecks = (cards: readonly StreamCard[], rows: number, byArea: boolean): CheckGroup[] => {
  const found = cards.slice(-rows).flatMap(foundOf);
  if (!byArea) return found.length > 0 ? [{ place: null, found }] : [];
  const groups: CheckGroup[] = [];
  found.forEach((entry) => {
    const place = placeOf(entry.check);
    const last = groups.at(-1);
    if (last && last.place === place) last.found.push(entry);
    else groups.push({ place, found: [entry] });
  });
  return groups;
};

export { groupChecks };
