/* @layer shared-hud @kind logic */
import { placesIn } from './places-in';
import type { Place, Visit } from './validate-parts.type';

const valuesIn = ({ value, path }: Visit): Visit[] => {
  const found: Place[] = [{ value, path, scope: null }];
  for (let at = 0; at < found.length; at += 1) {
    const next = found[at];
    if (next) placesIn(next).forEach((inner) => found.push(inner));
  }
  return found;
};

export { valuesIn };
