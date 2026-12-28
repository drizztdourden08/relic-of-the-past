/* @layer shared-storage @kind logic */
import type { BxelLink, BxelRefusalReason, BxelReturn } from './bxel-link.type';
import type { BxelSprite, BxelTaken, ReadBxel, SlotSpan } from './bxel.type';
import { palettesFromBxel } from './palettes-from-bxel';
import { pictureSlots } from './picture-slots';
import { picturesOfTarget } from './pictures-of-target';
import { pixelLedger } from './pixel-ledger';
import { readBxelFile } from './read-bxel-file';
import { slotSpans } from './slot-spans';
import { slotsOfFrame } from './slots-of-frame';
import { writesOfPicture } from './writes-of-picture';

const sentSlots = ({ swatches }: ReadBxel, { palettes }: BxelLink, spans: readonly SlotSpan[]): Map<number, number> => {
  const sent = palettes.flatMap(({ swatches: ids }, group) => ids.map((id, at) => [id, (spans[group]?.offset ?? 0) + at] as const));
  const slotOfId = new Map(sent);
  return new Map(swatches.flatMap(({ id }, position) => {
    const slot = slotOfId.get(id);
    return slot === undefined ? [] : [[position, slot] as const];
  }));
};

const readBxelSprite = async (bytes: Uint8Array, link: BxelLink, sprite: BxelSprite): Promise<BxelTaken> => {
  const { target, fileName } = link;
  const refusal = (pose: string | null, reason: BxelRefusalReason) => ({ fileName, pose, reason });
  const returned: BxelReturn = { target, taken: [], unchanged: [], refused: [] };
  const file = await readBxelFile(bytes);
  if (!file) return { returned: { ...returned, refused: [refusal(null, 'unreadable')] }, cells: {}, palettes: {} };

  const spans = slotSpans(sprite.target);
  const slotOf = sentSlots(file, link, spans);
  const pictures = new Map(picturesOfTarget(sprite.target).map((picture) => [picture.pose, picture.layout]));
  const ledger = pixelLedger();

  const take = async (frameId: string, pose: string): Promise<'taken' | 'unchanged' | BxelRefusalReason> => {
    const layout = pictures.get(pose);
    if (!layout) return 'missing';
    const read = await slotsOfFrame({ file, frameId, layout, slotOf });
    if ('reason' in read) return read.reason;
    const before = pictureSlots({ target: sprite.target, layout, cells: sprite.cells, spans });
    const writes = writesOfPicture({ sprite, spans, layout, before, after: read.slots });
    if (!writes) return 'colors';
    if (writes.length === 0) return 'unchanged';
    return ledger.add(writes) ? 'taken' : 'conflict';
  };

  for (const { frameId, pose } of link.pictures) {
    const outcome = await take(frameId, pose);
    if (outcome === 'taken' || outcome === 'unchanged') returned[outcome].push(pose);
    else returned.refused.push(refusal(pose, outcome));
  }
  returned.taken = [...new Set(returned.taken)];
  returned.unchanged = [...new Set(returned.unchanged)].filter((pose) => !returned.taken.includes(pose));
  return { returned, cells: ledger.cellsFrom(sprite.cells), palettes: palettesFromBxel(file, link, sprite.palettes) };
};

export { readBxelSprite };
