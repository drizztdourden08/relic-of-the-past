/* @layer renderer-app @kind logic */
import { getCheck, getLocation, getScreen } from '@rotp/game-data';
import type { CheckId, CheckRecord } from '@rotp/game-data';
import { placeName } from '@app/game/record-text';
import type { CheckGroup } from '../ChecksRoute.type';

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

const groupChecks = (ids: readonly string[], rows: number, byArea: boolean): CheckGroup[] => {
  const checks = ids.flatMap((id) => known(() => getCheck(id as CheckId)) ?? []).slice(-rows);
  if (!byArea) return checks.length > 0 ? [{ place: null, checks }] : [];
  const groups: CheckGroup[] = [];
  checks.forEach((check) => {
    const place = placeOf(check);
    const last = groups.at(-1);
    if (last && last.place === place) last.checks.push(check);
    else groups.push({ place, checks: [check] });
  });
  return groups;
};

export { groupChecks };
