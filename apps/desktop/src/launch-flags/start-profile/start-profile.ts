/* @layer renderer-lib @kind logic */
import { startupFlag } from '../startup-flag';

const startProfileFlag = (): string | null => {
  const raw = startupFlag('start-profile');
  if (typeof raw !== 'string' || raw.trim() === '') return null;
  return raw.trim();
};

export { startProfileFlag };
