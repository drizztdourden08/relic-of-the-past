/* @layer shared-run @kind logic */
import { RACE_FIELDS } from './race-fields.constants';
import type { RaceSetup, RaceSetupProblem, RaceSetupReading } from './race-setup.type';
import { RACE_BLOCK_BYTES, RACE_VERSION } from './race.constants';

const refused = (problem: RaceSetupProblem, field: string | null = null): RaceSetupReading => ({ ok: false, problem, field });

const jsonOf = (text: string): { value: unknown } | null => {
  try {
    return { value: JSON.parse(text) as unknown };
  } catch {
    return null;
  }
};

const wrongField = (found: Record<string, unknown>): string | undefined =>
  Object.entries(RACE_FIELDS).find(([field, test]) => !test(found[field]))?.[0];

const isRaceSetup = (found: object): found is RaceSetup => wrongField({ ...found }) === undefined;

const knownPart = (found: RaceSetup): RaceSetup => {
  const { v, name, app, romSha1, items, options, hiddenSeed, placement, settings, ownGroups, packs, widgets, allow } = found;
  return { v, name, app, romSha1, items, options, hiddenSeed, placement, settings, ownGroups, packs, widgets, allow };
};

const parseRaceSetup = (text: string): RaceSetupReading => {
  if (new TextEncoder().encode(text).length > RACE_BLOCK_BYTES) return refused('too-large');
  const read = jsonOf(text);
  if (read === null) return refused('not-json');
  if (read.value === null || typeof read.value !== 'object' || Array.isArray(read.value)) return refused('not-a-race');
  const found = read.value as Record<string, unknown>;
  if (typeof found.v !== 'number' || !('settings' in found)) return refused('not-a-race');
  if (found.v > RACE_VERSION) return refused('newer-version');
  return isRaceSetup(found) ? { ok: true, setup: knownPart(found) } : refused('bad-field', wrongField(found));
};

export { parseRaceSetup };
