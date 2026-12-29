/* @layer shared-game @kind logic */
import { classifyReceiptItem } from './receipt-item-class';
import { flavourKeyOf, giverFlavourOf } from './receipt-flavour';
import { numberedItemLabel } from './numbered-item-label';
import { renderDelivered, renderFoundItem, renderJunk, renderProgressive } from './receipt-templates';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptMessageParams } from './render-receipt-message.type';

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
  if (count !== undefined) return found();
  switch (itemClass.kind) {
    case 'progressive':
      return renderProgressive(itemClass.slot, voice);
    case 'junk':
    case 'money':
      return renderJunk(itemName, voice, itemClass.kind);
    case 'capacity':
    case 'capacity-progressive':
    case 'dungeon-item':
    case 'standard':
      return found();
  }
};

export { renderReceiptMessage };
