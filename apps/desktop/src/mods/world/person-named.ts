/* @layer renderer-app @kind logic */
import { personCode } from '@rotp/mods';
import { placedNames } from './placed-names';

const personNamed = (code: number): { mod: string; person: string } | null => {
  for (const [mod, people] of Object.entries(placedNames.people)) {
    const person = Object.keys(people).find((name) => personCode(people[name] ?? 0) === code);
    if (person !== undefined) return { mod, person };
  }
  return null;
};

export { personNamed };
