/* @layer bridge-wasm @kind logic */
import { callPtr } from '../../bridge/wasm-call';
import { fluidNow } from '../fluid-now';
import { LINK_MIDDLE, PIXEL_BYTES } from './lit-cover.constants';
import type { CoverScene, PictureView } from './lit-cover.type';

const coverSceneNow = (kept: PictureView): CoverScene | null => {
  const { old, view } = fluidNow;
  if (!old || !view || old.shares === 0) return null;
  const { rect: { x, y, width, height } } = view, { shift: [across, down], plain, shares } = old, size = width * height * PIXEL_BYTES;
  return callPtr<CoverScene>('WasmFluidInfo', ({ HEAPU8: memory }) => ({
    width, height, plain: memory.subarray(plain, plain + size), shares: memory.subarray(shares, shares + size),
    moved: [x - across - kept.rect.x, y - down - kept.rect.y],
    link: [kept.link[0] - kept.rect.x + LINK_MIDDLE[0], kept.link[1] - kept.rect.y + LINK_MIDDLE[1]],
  }));
};

export { coverSceneNow };
