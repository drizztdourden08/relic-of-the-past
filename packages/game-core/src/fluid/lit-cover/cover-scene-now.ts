/* @layer bridge-wasm @kind logic */
import { callPtr } from '../../bridge/wasm-call';
import { fluidNow } from '../fluid-now';
import { LINK_MIDDLE, PIXEL_BYTES, WHOLE } from './lit-cover.constants';
import type { CoverScene, PictureView } from './lit-cover.type';

const coverSceneNow = (kept: PictureView | null): CoverScene | null => {
  const { old, view, shares, isVeiled } = fluidNow;
  if (!view || shares === 0 || (!isVeiled && !(old && kept))) return null;
  const { rect: { x, y, width, height } } = view, [across, down] = old?.shift ?? [0, 0], from = kept ?? view, size = width * height * PIXEL_BYTES;
  return callPtr<CoverScene>('WasmFluidInfo', (mod) => ({
    width, height, plain: old && kept ? mod.HEAPU8.subarray(old.plain, old.plain + size) : null, shares: mod.HEAPU8.subarray(shares, shares + size),
    bright: Number(mod.ccall('WasmFluidCoverBright', 'number', [], [])) / WHOLE,
    moved: [x - across - from.rect.x, y - down - from.rect.y],
    link: [from.link[0] - from.rect.x + LINK_MIDDLE[0], from.link[1] - from.rect.y + LINK_MIDDLE[1]],
  }));
};

export { coverSceneNow };
