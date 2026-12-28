/* @layer shared-game @kind logic */
import { upgradeItemOfName } from '@rotp/game-data';
import { itemKeyOfName } from '../../world/display-names/item-key-name';
import { fillText } from './fill-text';
import { pluralText } from './plural-text';
import type { ReceiptVoice } from './receipt-voice.type';

const upgradeText = (itemName: string, voice: ReceiptVoice): string | undefined => {
  const upgrade = upgradeItemOfName(itemName);
  const { capacity: { tiers }, names } = voice.texts;
  if (upgrade === undefined || names === undefined) return undefined;
  return fillText(names.upgrades[upgrade.family], { tiers: pluralText(tiers, upgrade.jump, voice) });
};

const itemText = (itemName: string, voice: ReceiptVoice): string => {
  const { nameOf, renamed, spell } = voice;
  if (nameOf === undefined) return renamed?.(itemKeyOfName(itemName)) ?? itemName;
  return nameOf(itemKeyOfName(itemName)) ?? upgradeText(itemName, voice) ?? spell?.(itemName) ?? itemName;
};

export { itemText };
