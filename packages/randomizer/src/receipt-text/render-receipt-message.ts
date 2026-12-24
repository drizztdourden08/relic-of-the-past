/* @layer shared-game @kind logic */
import { classifyReceiptItem } from './receipt-item-class';
import { flavourKeyOf } from './receipt-flavour';
import { numberedItemLabel } from './numbered-item-label';
import { renderDelivered, renderFoundItem, renderJunk, renderProgressive } from './receipt-templates';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptMessageParams } from './render-receipt-message.type';

const renderReceiptMessage = (params: ReceiptMessageParams): ReceiptLine => {
  const { kind, itemName, locationName, count, voice } = params;
  const label = numberedItemLabel(itemName, count, voice);
  if (kind === 'delivered') return renderDelivered(locationName, label, voice);
  const itemClass = classifyReceiptItem(itemName);
  const found = (): ReceiptLine => renderFoundItem({
    key: flavourKeyOf(itemName, itemClass.kind === 'dungeon-item'),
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
      return renderJunk(itemName, voice);
    case 'capacity':
    case 'capacity-progressive':
    case 'dungeon-item':
    case 'standard':
      return found();
  }
};

export { renderReceiptMessage };
