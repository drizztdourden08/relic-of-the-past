/* @layer packages @kind logic */
import { LIMITS } from './limits-text.constants';

const limitText = (name: string): string => {
  const [, limit] = LIMITS.get(name) ?? [];
  if (limit === undefined) throw new Error(`There is no limit "${name}".`);
  return limit;
};

export { limitText };
