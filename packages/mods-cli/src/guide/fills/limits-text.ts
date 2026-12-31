/* @layer packages @kind logic */
import { tableText } from '../table-text';
import { LIMITS } from './limits-text.constants';

const limitText = (name: string): string => {
  const [, limit] = LIMITS.get(name) ?? [];
  if (limit === undefined) throw new Error(`There is no limit "${name}".`);
  return limit;
};

const limitsText = (): string => tableText(['What', 'Limit'], [...LIMITS.values()].map(([about, limit]) => [about, limit]));

export { limitText, limitsText };
