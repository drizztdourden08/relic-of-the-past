/* @layer shared-features @kind logic */
import type { GbaEntry } from '../gba.type';

const gbaKeyOf = ({ id, home }: GbaEntry): string => {
  if ('in' in home) return `${home.in}.${id}`;
  return 'shared' in home ? home.shared : home.fix;
};

export { gbaKeyOf };
