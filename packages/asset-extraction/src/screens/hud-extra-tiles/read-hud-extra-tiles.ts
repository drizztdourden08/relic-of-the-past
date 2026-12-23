/* @layer shared-asset-extraction @kind logic */
import type { RomData } from '../../rom/rom-types';
import type { HudExtraTilesSource } from '../screen-payload.type';
import { HUD_TILE_BYTES, PORT_EXTRA_TILE_COUNT } from './hud-extra-tiles.constants';

/** The cartridge's extra HUD tiles as the block the core takes, blank past the tiles the cartridge has. */
const readHudExtraTiles = (rom: RomData, source?: HudExtraTilesSource): Uint8Array | undefined => {
  if (!source) return undefined;
  const block = new Uint8Array(PORT_EXTRA_TILE_COUNT * HUD_TILE_BYTES);
  const count = Math.min(source.count, PORT_EXTRA_TILE_COUNT);
  block.set(rom.getBytes(source.address, count * HUD_TILE_BYTES));
  return block;
};

export { readHudExtraTiles };
