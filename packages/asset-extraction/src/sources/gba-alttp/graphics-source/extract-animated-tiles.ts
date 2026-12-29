/* @layer shared-asset-extraction @kind logic */
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { ANIMATED_FRAMES, ANIMATED_SETS, ANIMATED_WINDOW_BYTES } from './animated-tiles.constants';
import { loadPalaceSheet } from './load-palace-sheet';

const extractAnimatedTiles = (rom: GbaRomReader): Buffer => {
  const frames = ANIMATED_SETS.flatMap((addresses) => {
    const sheets = addresses.map((address) => loadPalaceSheet(rom, address));
    return Array.from({ length: ANIMATED_FRAMES }, (_, frame) =>
      sheets.map((sheet) => sheet.subarray(frame * ANIMATED_WINDOW_BYTES, (frame + 1) * ANIMATED_WINDOW_BYTES)));
  });
  return convertGbaSheetToSnes4bpp(Buffer.concat(frames.flat()));
};

export { extractAnimatedTiles };
