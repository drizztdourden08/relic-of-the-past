/* @layer renderer-lib @kind logic */
import type { StartupLoad } from '@app/startup-options/startup-options.type';
import { QUICK_SLOTS } from '@app/storage/save-files/save-files.constants';
import { startupFlag } from '../startup-flag';
import { AUTO_STATE_WORD } from './start-state.constants';

const quickSlotOf = (text: string): number | null => {
  const slot = /^\d+$/.test(text) ? Number(text) : 0;
  return slot >= 1 && slot <= QUICK_SLOTS ? slot - 1 : null;
};

const startStateFlag = (): StartupLoad | null => {
  const raw = startupFlag('start-state');
  if (typeof raw !== 'string' || raw.trim() === '') return null;
  const text = raw.trim();
  if (text.toLowerCase() === AUTO_STATE_WORD) return { kind: 'auto' };
  const slot = quickSlotOf(text);
  return slot === null ? { kind: 'named', name: text } : { kind: 'quick', slot };
};

export { startStateFlag };
