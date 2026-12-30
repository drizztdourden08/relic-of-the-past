/* @layer renderer-components @kind logic */
import type { ProfileRandomizerConfig } from '@app/profiles/types';

const onlineRaceConfig = (
  randomizer: ProfileRandomizerConfig, { slotName, serverUrl = '', password }: Pick<ProfileRandomizerConfig, 'slotName' | 'serverUrl' | 'password'>,
): ProfileRandomizerConfig => ({
  ...randomizer,
  mode: 'online',
  slotName,
  deathLink: false,
  trackOtherPlayers: true,
  ...(serverUrl === '' ? {} : { serverUrl }),
  ...(password ? { password } : {}),
});

export { onlineRaceConfig };
