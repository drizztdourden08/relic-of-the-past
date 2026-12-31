/* @layer shared-features @kind logic */
import type { GameSettings } from '../../settings/settings.type';
import type { GbaEntry, GbaValue } from '../gba.type';
import { knownGbaValue } from './known-gba-value';

const storedValue = (settings: GameSettings, { id, home }: GbaEntry): unknown => {
  if ('in' in home) return settings[home.in][id];
  return 'shared' in home ? settings[home.shared] : settings.bugFixToggles?.[home.fix] ?? settings.miscBugFixes;
};

const gbaValueOf = (settings: GameSettings, entry: GbaEntry): GbaValue => knownGbaValue(entry.control, storedValue(settings, entry));

export { gbaValueOf };
