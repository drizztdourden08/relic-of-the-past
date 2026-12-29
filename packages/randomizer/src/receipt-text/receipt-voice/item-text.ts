/* @layer shared-game @kind logic */
import { upgradeItemOfName } from '@rotp/game-data';
import { WALLET_STEP_RUPEES } from '../../foreign-items/receipt-jump-message.constants';
import { itemKeyOfName } from '../../world/display-names/item-key-name';
import { englishName } from './english-name';
import { fillText } from './fill-text';
import { pluralText } from './plural-text';
import type { ReceiptVoice } from './receipt-voice.type';

const upgradeText = (itemName: string, voice: ReceiptVoice): string | undefined => {
  const upgrade = upgradeItemOfName(itemName);
  const { capacity: { tiers }, demand: { amounts }, names } = voice.texts;
  if (upgrade === undefined || names === undefined) return undefined;
  const more = upgrade.family === 'wallet'
    ? pluralText(amounts.rupees, upgrade.jump * WALLET_STEP_RUPEES, voice)
    : pluralText(tiers, upgrade.jump, voice);
  return fillText(names.upgrades[upgrade.family], { tiers: more });
};

const itemText = (itemName: string, voice: ReceiptVoice): string => {
  const { nameOf, renamed, spell } = voice;
  if (nameOf === undefined) return renamed?.(itemKeyOfName(itemName)) ?? englishName(itemName);
  return nameOf(itemKeyOfName(itemName)) ?? upgradeText(itemName, voice) ?? spell?.(itemName) ?? itemName;
};

export { itemText };
