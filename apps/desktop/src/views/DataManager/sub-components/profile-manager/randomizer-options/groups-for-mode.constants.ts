/* @layer renderer-components @kind constants */
import { DEATH_LINK_KEY, LOCKED_ONLINE_OPTION_KEYS } from '@rotp/randomizer';
import type { ProfileRandomizerConfig } from '@app/profiles/types';

const HIDDEN_KEYS_BY_MODE: Readonly<Record<ProfileRandomizerConfig['mode'], ReadonlySet<string>>> = {
  local: new Set([DEATH_LINK_KEY]),
  online: LOCKED_ONLINE_OPTION_KEYS,
  archipelia: LOCKED_ONLINE_OPTION_KEYS,
};

export { HIDDEN_KEYS_BY_MODE };
