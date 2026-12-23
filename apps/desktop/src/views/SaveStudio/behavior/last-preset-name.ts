/* @layer renderer-components @kind logic */
import type { SaveDraft } from '@rotp/game-core';

/** The name of the last preset applied to the draft and still in its log, or null without one. */
const lastPresetName = ({ log }: SaveDraft): string | null => {
  const applied = [...log].reverse().find(({ cause }) => cause === 'preset');
  const name = applied?.labelArgs?.preset;
  return typeof name === 'string' ? name : null;
};

export { lastPresetName };
