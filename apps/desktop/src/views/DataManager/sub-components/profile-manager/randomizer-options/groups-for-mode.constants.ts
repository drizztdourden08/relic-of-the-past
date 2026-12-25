/* @layer renderer-components @kind constants */
import { DEATH_LINK_KEY, LOCAL_ONLY_OPTION_KEYS, LOCKED_ONLINE_OPTION_KEYS } from '@rotp/randomizer';
import type { ProfileRandomizerConfig } from '@app/profiles/types';

const HIDDEN_ONLINE_KEYS: ReadonlySet<string> = new Set([...LOCAL_ONLY_OPTION_KEYS, ...LOCKED_ONLINE_OPTION_KEYS]);

const HIDDEN_KEYS_BY_MODE: Readonly<Record<ProfileRandomizerConfig['mode'], ReadonlySet<string>>> = {
  local: new Set([DEATH_LINK_KEY]),
  online: HIDDEN_ONLINE_KEYS,
  archipelia: HIDDEN_ONLINE_KEYS,
};

export { HIDDEN_KEYS_BY_MODE };
