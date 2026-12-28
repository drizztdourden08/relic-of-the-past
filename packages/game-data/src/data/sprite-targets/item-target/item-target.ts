/* @layer shared-game @kind logic */
import type { SpriteTargetRecord } from '../types';
import { dropPicture } from './drop-picture';
import { heldPicture } from './held-picture';
import { itemPalette } from './item-palette';
import type { ItemTargetSpec } from './item-target.type';

const itemTarget = ({ id, name, item, held, drops = [], cast = [], gear }: ItemTargetSpec): SpriteTargetRecord => {
  const shown = [
    ...(held ? [{ ...heldPicture(held), files: held.files }] : []),
    ...drops.map((drop, at) => ({ ...dropPicture(drop, at + 1), files: drop.files })),
  ];
  return {
    id: `target-item-${id}`,
    name,
    kind: 'item',
    cast: [...(held?.receipts ?? []).map((receiptId) => ({ by: 'item' as const, receiptId })), ...cast],
    cells: shown.flatMap(({ cells }) => cells),
    palettes: [itemPalette(held?.row ?? drops[0]?.row ?? 1, gear)],
    poses: shown.map(({ pose }) => pose),
    animations: [],
    screens: [],
    item: { id: item, pictures: shown.map(({ pose, files }) => ({ pose: pose.id, files: [...files] })) },
  };
};

export { itemTarget };
