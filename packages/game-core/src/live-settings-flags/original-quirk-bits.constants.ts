/* @layer bridge-wasm @kind constants */
import type { ORIGINAL_QUIRK_KEYS } from '@rotp/features';

const ORIGINAL_QUIRK_BITS: Record<(typeof ORIGINAL_QUIRK_KEYS)[number], number> = {
  jaDashItems: 1,
  jaSwimAnyone: 2,
  jaMirrorBlocks: 4,
  jaSuperBunny: 8,
  jaScreenEdges: 16,
  jaFallTouch: 32,
  jaBombRecoil: 64,
};

export { ORIGINAL_QUIRK_BITS };
