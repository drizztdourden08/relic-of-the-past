/* @layer renderer-lib @kind logic */
import { CLASSIC_SETTINGS, raceGroupOf } from '@rotp/features';
import { canonicalJson } from '@rotp/run-record';
import type { RaceGroup } from '@rotp/run-record';
import type { RaceRules } from './race-draft.type';

const changedInGroup = (settings: RaceRules['settings'], group: RaceGroup): number =>
  Object.entries(CLASSIC_SETTINGS)
    .filter(([key, classic]) => raceGroupOf(key) === group && canonicalJson(settings[key] ?? classic) !== canonicalJson(classic))
    .length;

export { changedInGroup };
