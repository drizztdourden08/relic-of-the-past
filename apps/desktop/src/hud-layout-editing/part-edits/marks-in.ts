/* @layer renderer-components @kind logic */
import { ANY_INPUT } from '@rotp/hud';

const marksIn = (value: unknown): readonly string[] => {
  if (typeof value === 'string') return [...value.matchAll(ANY_INPUT)].flatMap(([, name]) => (name ? [name] : []));
  if (typeof value !== 'object' || value === null) return [];
  return [...new Set(Object.values(value).flatMap(marksIn))];
};

export { marksIn };
