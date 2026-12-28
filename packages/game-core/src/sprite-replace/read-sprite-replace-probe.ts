/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';
import { SPRITE_REPLACE_PROBE } from './sprite-replace.constants';
import type { SpriteReplaceProbe } from './sprite-replace.type';

const readSpriteReplaceProbe = (mod: EmscriptenModule): SpriteReplaceProbe | null => {
  const read = (what: number): number => mod.ccall('WasmProbeSpriteReplace', 'number', ['number'], [what]);
  if (read(SPRITE_REPLACE_PROBE.loaded) < 0) return null;
  return {
    active: read(SPRITE_REPLACE_PROBE.active) === 1,
    slots: read(SPRITE_REPLACE_PROBE.slots),
    banks: read(SPRITE_REPLACE_PROBE.banks),
    dropped: read(SPRITE_REPLACE_PROBE.dropped),
    loaded: read(SPRITE_REPLACE_PROBE.loaded) === 1,
    gateOpen: read(SPRITE_REPLACE_PROBE.gateOpen) === 1,
    iconTiles: read(SPRITE_REPLACE_PROBE.iconTiles),
  };
};

export { readSpriteReplaceProbe };
