/* @layer shared-storage @kind logic */
import type { FrameRequest, FrameSlots } from './bxel.type';
import { UNKNOWN_SLOT } from './bxel.constants';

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
