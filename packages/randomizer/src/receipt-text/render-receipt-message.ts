/* @layer shared-game @kind logic */
import { classifyReceiptItem } from './receipt-item-class';
import { flavourKeyOf, giverFlavourOf } from './receipt-flavour';
import { numberedItemLabel } from './numbered-item-label';
import { renderDelivered, renderFoundItem, renderJunk, renderProgressive } from './receipt-templates';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptItemClass } from './receipt-item-class.type';
import type { ReceiptVoice } from './receipt-voice';
import type { ReceiptMessageParams } from './render-receipt-message.type';

const plainLineOf = (itemClass: ReceiptItemClass, itemName: string, voice: ReceiptVoice | undefined): ReceiptLine | null => {
  switch (itemClass.kind) {
    case 'progressive':
      return renderProgressive(itemClass.slot, voice);
    case 'junk':
    case 'money':
    case 'trap':
      return renderJunk(itemName, voice, itemClass.kind);
    case 'capacity':
    case 'capacity-progressive':
    case 'dungeon-item':
    case 'standard':
      return null;
  }
};

const renderReceiptMessage = (params: ReceiptMessageParams): ReceiptLine => {
  const { kind, itemName, locationName, fromGiver = false, count, voice } = params;
  const label = numberedItemLabel(itemName, count, voice);
  if (kind === 'delivered') return renderDelivered(locationName, label, voice);
  const itemClass = classifyReceiptItem(itemName);
  const key = flavourKeyOf(itemName, itemClass.kind === 'dungeon-item');
  const found = (): ReceiptLine => renderFoundItem({
    key: fromGiver ? giverFlavourOf(key) : key,
    label,
    source: locationName,
    count,
    voice,
  });
  return count === undefined ? plainLineOf(itemClass, itemName, voice) ?? found() : found();
};

export { renderReceiptMessage };
