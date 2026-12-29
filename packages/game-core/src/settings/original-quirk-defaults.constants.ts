/* @layer bridge-wasm @kind constants */
import type { GameSettings, ORIGINAL_QUIRK_KEYS } from '@rotp/features';

const ORIGINAL_QUIRK_DEFAULTS: Pick<GameSettings, 'japaneseBehaviour' | (typeof ORIGINAL_QUIRK_KEYS)[number]> = {
  japaneseBehaviour: false,
  jaDashItems: false,
  jaSwimAnyone: false,
  jaMirrorBlocks: false,
  jaSuperBunny: false,
  jaScreenEdges: false,
  jaFallTouch: false,
  jaBombRecoil: false,
};

export { ORIGINAL_QUIRK_DEFAULTS };
