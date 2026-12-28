/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { upgradeItemOfName } from '@rotp/game-data';
import { isForeignItem, isUnrecordedItem, itemKeyName, UNRECORDED } from '@rotp/randomizer';
import type { ItemKey } from '@rotp/randomizer';
import { textOf } from '@app/shell/text-bridge';
import { foreignItemText } from './foreign-item-text';
import { itemName } from './item-name';
import { RUPEES_PER_WALLET_STEP } from './item-key-text.constants';

const upgradeText = (name: string): string => {
  const upgrade = upgradeItemOfName(name);
  switch (upgrade?.family) {
    case 'explosives': return textOf(msg('randomizer-rotp:item.bomb-upgrade', { count: upgrade.jump }));
    case 'projectiles': return textOf(msg('randomizer-rotp:item.arrow-upgrade', { count: upgrade.jump }));
    case 'wallet': return textOf(msg('randomizer-rotp:item.wallet-upgrade', { rupees: String(upgrade.jump * RUPEES_PER_WALLET_STEP) }));
    case 'meter':
    case undefined:
    default: return name;
  }
};

const itemKeyText = (item: ItemKey): string => {
  if (isForeignItem(item)) return textOf(foreignItemText());
  if (item === UNRECORDED.quiver) return textOf(msg('game-labels:sprite.quiver'));
  const name = itemKeyName(item);
  return isUnrecordedItem(item) ? upgradeText(name) : itemName({ id: item, name });
};

export { itemKeyText };
