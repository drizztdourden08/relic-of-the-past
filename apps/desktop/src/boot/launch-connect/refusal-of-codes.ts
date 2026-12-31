/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { AP_GAME } from '@rotp/randomizer';

/** What the server says when it does not let a slot in, for the player. */
const refusalOfCodes = (codes: readonly string[], name: string): Text => {
  const [code] = codes;
  switch (code) {
    case undefined:
      return msg('randomizer:notice.refused.plain');
    case 'InvalidSlot':
      return msg('randomizer:notice.refused.no-player', { name });
    case 'InvalidGame':
      return msg('randomizer:notice.refused.other-game', { game: AP_GAME, name });
    case 'IncompatibleVersion':
      return msg('randomizer:notice.refused.old-client');
    case 'InvalidPassword':
      return msg('randomizer:notice.refused.password');
    case 'InvalidItemsHandling':
      return msg('randomizer:notice.refused.settings');
    default:
      return msg('randomizer:notice.refused.code', { code });
  }
};

export { refusalOfCodes };
