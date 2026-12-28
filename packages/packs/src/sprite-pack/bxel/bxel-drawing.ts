/* @layer shared-storage @kind logic */
import { bxelId } from './bxel-id';
import { BXEL_ENTRIES } from './bxel.constants';
import type { BxelPicture } from './bxel.type';

const UNLOCKED = { pixels: false, transparency: false, position: false };

const CORNER = { x2: 0, y2: 0 };

const bxelDrawing = ({ label, layout }: BxelPicture, name: string, bankId: string, durationMs: number) => {
  const cel = bxelId('cel');
  const frame = bxelId('spriteFrame');
  const { width, height } = layout;
  return {
    entry: `${BXEL_ENTRIES.cels}${cel}.idx`,
    sprite: {
      id: bxelId('sprite'),
      name,
      role: 'frame',
      bankId,
      width,
      height,
      pivot: CORNER,
      layers: [{ id: bxelId('layer'), name: label, visible: true, lock: UNLOCKED, cels: { [frame]: cel } }],
      frames: [{ id: frame, durationMs }],
      tags: [],
      slices: [],
      celIds: [cel],
    },
  };
};

export { bxelDrawing };
