/* @layer shared-storage @kind logic */
import type { PictureLayout } from '../picture/picture.type';
import type { BxelRefusalReason } from './bxel-link.type';
import type { ReadBxel } from './bxel.type';

type FrameSlots = { slots: Int16Array } | { reason: BxelRefusalReason };

type FrameRequest = { file: ReadBxel; frameId: string; layout: PictureLayout; slotOf: ReadonlyMap<number, number> };

const UNKNOWN_SLOT = -1;

const slotsOfFrame = async ({ file, frameId, layout, slotOf }: FrameRequest): Promise<FrameSlots> => {
  const frame = file.frames.find(({ id }) => id === frameId);
  const sprite = file.sprites.find(({ id }) => id === frame?.spriteId);
  if (!sprite) return { reason: 'missing' };
  const area = layout.width * layout.height;
  if (sprite.width !== layout.width || sprite.height !== layout.height) return { reason: 'size' };
  const slots = new Int16Array(area);
  for (const id of sprite.cels) {
    const pixels = await file.celOf(id);
    if (pixels?.length !== area) return { reason: 'unreadable' };
    pixels.forEach((value, at) => { if (value !== 0) slots[at] = slotOf.get(value) ?? UNKNOWN_SLOT; });
  }
  return slots.includes(UNKNOWN_SLOT) ? { reason: 'colors' } : { slots };
};

export { slotsOfFrame };
