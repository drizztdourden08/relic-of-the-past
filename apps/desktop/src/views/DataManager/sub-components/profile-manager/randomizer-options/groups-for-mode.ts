/* @layer renderer-components @kind logic */
import type { LockedOptionGroup } from '@app/compounds/RandomizerOptionRow';
import { HIDDEN_KEYS_BY_MODE } from './groups-for-mode.constants';
import type { ProfileRandomizerConfig } from '@app/profiles/types';

const groupsForMode = (
  groups: readonly LockedOptionGroup[], mode: ProfileRandomizerConfig['mode'] | undefined,
): readonly LockedOptionGroup[] => {
  if (mode === undefined) return groups;
  const hidden = HIDDEN_KEYS_BY_MODE[mode];
  return groups.map(({ group, options }) => ({ group, options: options.filter((option) => !hidden.has(option.key)) }));
};

export { groupsForMode };
