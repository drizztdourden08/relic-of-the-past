/* @layer renderer-appshell @kind logic */
import { gameI18n, resolveGameTag } from '@app/shell/game-locale';
import { forgetNameTables } from '@app/views/PauseMenuView/behavior/forget-name-tables';
import { loadLanguageScreens } from './load-language-screens';
import { profileNames } from './profile-names';
import type { ProfileNames, ProfileTextOptions } from './profile-names.type';
import { settleProfileLanguage } from './settle-profile-language';

const loadProfileText = async (profile: Profile, dat: ArrayBuffer, { vanillaSafe }: ProfileTextOptions): Promise<ProfileNames> => {
  forgetNameTables();
  const settled = await settleProfileLanguage(profile, new Uint8Array(dat));
  await gameI18n.setLocale(await resolveGameTag(settled.language));
  const player = vanillaSafe ? { ...settled, namePacks: [] } : settled;
  const names = await profileNames(player, dat);
  await loadLanguageScreens(player.language, names.namePacks);
  return names;
};

export { loadProfileText };
