/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, numberAt } from '../validate-box';
import { PLACE_KEYS } from './validate-placement.constants';
import type { Issues } from '../validate-box';
import type { HudPlace } from '../../types/hud-node';

const placeAt = (value: unknown, path: string, issues: Issues): HudPlace | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ column?, row?, colSpan?, rowSpan? }') });
    return undefined;
  }
  checkKeys(value, PLACE_KEYS, path, issues);
  const place: HudPlace = {};
  PLACE_KEYS.forEach((key) => {
    const at = `${path}.${key}`;
    const n = numberAt(value[key], at, issues);
    if (n === undefined) return;
    if (!Number.isInteger(n) || n < 1) { issues.push({ path: at, message: ISSUE.wholeFromOne() }); return; }
    place[key] = n;
  });
  return place;
};

export { placeAt };
