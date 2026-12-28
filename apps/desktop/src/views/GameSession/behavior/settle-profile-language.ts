/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { LANGUAGE_NAMES } from '@rotp/languages';
import { datHasLanguage } from '@app/game/dat-has-language';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { listSelectableSets } from '@app/storage/languages-store';
import type { SelectableSet } from '@app/storage/languages-store/selectable-set.type';
import { updateProfile } from '@app/storage/profile-store';

const reasonOf = ({ base, lacksBaseFont }: SelectableSet): Text => (
  lacksBaseFont ? msg('errors:rom.fontMissing', { languages: [LANGUAGE_NAMES.get(base) ?? base] }) : ''
);

const settleProfileLanguage = async (profile: Profile, dat: Uint8Array): Promise<Profile> => {
  const { id, name: player, language } = profile;
  if (!language || datHasLanguage(dat, language)) return profile;
  const set = (await listSelectableSets()).find((one) => one.id === language);
  const fallback = textOf(msg('data-manager:language.us'));
  log.app(`[Languages] "${player}" asks for "${language}", which the game text does not hold: it starts in the default language`, 'warn');
  const message = set
    ? msg('views-game-session:toast.languageUnbuilt', { name: set.name, fallback, reason: textOf(reasonOf(set)) })
    : msg('views-game-session:toast.languageGone', { name: language, profile: player, fallback });
  toast({ message: textOf(message), variant: 'warning', duration: 0 });
  if (!set) await updateProfile(id, { language: null });
  return { ...profile, language: undefined };
};

export { settleProfileLanguage };
