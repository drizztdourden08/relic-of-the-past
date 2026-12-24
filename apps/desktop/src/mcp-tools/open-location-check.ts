/* @layer renderer-app @kind logic */
import { getCheck } from '@rotp/game-data';
import { isCoreReady } from '@rotp/game-core';
import { isWritable, markPlanOf } from '@rotp/randomizer';
import { checkIdOfApName } from './ap-location-lookup';
import { isApName } from './is-ap-name';
import { nearMatches } from './near-matches';
import { MARK_REFUSAL_REASONS } from './open-location-check.constants';
import type { OpenLocationResult } from './open-location-check.type';
import { reportStandingCheck } from './report-standing-check';

const unknownName = (name: string): OpenLocationResult => {
  const near = nearMatches(name);
  const hint = near.length === 0 ? 'no near matches' : `near matches: ${near.map((label) => `"${label}"`).join(', ')}`;
  return { ok: false, error: `"${name}" is not an Archipelago location name; ${hint}` };
};

const openLocationCheck = (name: string): OpenLocationResult => {
  if (!isApName(name)) return unknownName(name);
  const checkId = checkIdOfApName(name);
  if (checkId === undefined) return { ok: false, error: `"${name}" is a location with no chest or event to open` };
  if (!isCoreReady()) return { ok: false, error: 'the game core is not running; load a game first' };
  const plan = markPlanOf(getCheck(checkId));
  if (!isWritable(plan)) return { ok: false, error: `"${name}" cannot be opened: ${MARK_REFUSAL_REASONS[plan.refusal]}` };
  plan.write();
  reportStandingCheck(checkId);
  return { ok: true, name, checkId };
};

export { openLocationCheck };
