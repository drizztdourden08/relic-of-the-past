/* @layer bridge-wasm @kind logic */
import { blurSheet } from './blur-sheet';
import { DOOR_BLOOM, SHEET_CHANNELS } from './windows.constants';
import type { LightSheet, OpenHole } from './windows.type';

const underLintel = (y: number, { top, bottom }: OpenHole): number => Math.min(1, Math.max(0, (y - top) / ((bottom - top) * DOOR_BLOOM.lintel)));

const doorBloom = (room: LightSheet, hole: OpenHole, top: number): LightSheet => {
  const rings = DOOR_BLOOM.rings.map(({ reach, share }) => ({ share, blurred: blurSheet(room, reach).values }));
  const values = room.values.map((own, at) => {
    const share = underLintel(top + Math.floor(at / (room.width * SHEET_CHANNELS)), hole);
    return own + rings.reduce((sum, ring) => sum + (ring.blurred[at] ?? 0) * ring.share, 0) * share;
  });
  return { ...room, values };
};

export { doorBloom };
