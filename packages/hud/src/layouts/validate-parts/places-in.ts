/* @layer shared-hud @kind logic */
import { COMMENT } from './validate-parts.constants';
import type { Place } from './validate-parts.type';

const placesIn = ({ value, path, scope }: Place): Place[] => {
  if (Array.isArray(value)) return value.map((inner: unknown, at) => ({ value: inner, path: `${path}[${at}]`, scope }));
  if (typeof value !== 'object' || value === null) return [];
  return Object.entries(value).filter(([key]) => key !== COMMENT)
    .map(([key, inner]: [string, unknown]) => ({ value: inner, path: `${path}.${key}`, scope }));
};

export { placesIn };
