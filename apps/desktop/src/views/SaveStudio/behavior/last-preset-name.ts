/* @layer renderer-components @kind logic */
import type { SaveDraft } from '@rotp/game-core';

const lastPresetName = ({ log }: SaveDraft): string | null => {
  const applied = [...log].reverse().find(({ cause }) => cause === 'preset');
  const name = applied?.labelArgs?.preset;
  return typeof name === 'string' ? name : null;
};

export { lastPresetName };
