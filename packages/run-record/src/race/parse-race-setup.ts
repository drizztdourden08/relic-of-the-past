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

const knownPart = (found: Record<string, unknown>): RaceSetup =>
  Object.fromEntries(Object.keys(RACE_FIELDS).map((field) => [field, found[field]])) as unknown as RaceSetup;

const parseRaceSetup = (text: string): RaceSetupReading => {
  if (new TextEncoder().encode(text).length > RACE_BLOCK_BYTES) return refused('too-large');
  const read = jsonOf(text);
  if (read === null) return refused('not-json');
  if (read.value === null || typeof read.value !== 'object' || Array.isArray(read.value)) return refused('not-a-race');
  const found = read.value as Record<string, unknown>;
  if (typeof found.v !== 'number' || !('settings' in found)) return refused('not-a-race');
  if (found.v > RACE_VERSION) return refused('newer-version');
  const wrong = Object.entries(RACE_FIELDS).find(([field, test]) => !test(found[field]));
  return wrong === undefined ? { ok: true, setup: knownPart(found) } : refused('bad-field', wrong[0]);
};

export { parseRaceSetup };
