/* @layer shared-features @kind logic */
import type { GameSettings } from '../../settings/settings.type';
import type { GbaEntry, GbaValue } from '../gba.type';

const gbaPatchOf = (settings: GameSettings, { id, home }: GbaEntry, value: GbaValue): Partial<GameSettings> => {
  if ('in' in home) return { [home.in]: { ...settings[home.in], [id]: value } };
  if ('shared' in home) return { [home.shared]: value };
  return { bugFixToggles: { ...settings.bugFixToggles, [home.fix]: value === true } };
};

export { gbaPatchOf };
