/* @layer bridge-wasm @kind logic */
import { bgr555ToRgba } from '../snes-color';
import { readSignSheets } from './read-sign-sheets';
import { tilesPicture } from './tiles-picture';
import { PALETTE_ROW, SIGN_PLACES, UPPER_HALF } from './world-map-signs.constants';
import type { SignPicture, SignPlace, WorldSigns } from './world-map-signs.type';

const readWorldSigns = (file: Uint8Array): WorldSigns | null => {
  const sheets = readSignSheets(file);
  if (!sheets) return null;
  const { palette } = sheets;
  const pictureAt = ({ sheet, tile, tiles, row }: SignPlace): SignPicture => {
    const first = (row - 1) * PALETTE_ROW - 1 + (sheet === 'map' ? UPPER_HALF : 0);
    const colourOf = (index: number): number => {
      const at = (first + index) * 2;
      return bgr555ToRgba((palette[at] ?? 0) | ((palette[at + 1] ?? 0) << 8));
    };
    return tilesPicture(sheets[sheet], tile, tiles, colourOf);
  };
  return Object.fromEntries(Object.entries(SIGN_PLACES).map(([name, place]) => [name, pictureAt(place)])) as WorldSigns;
};

export { readWorldSigns };
