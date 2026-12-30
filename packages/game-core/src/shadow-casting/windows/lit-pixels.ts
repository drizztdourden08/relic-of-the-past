/* @layer bridge-wasm @kind logic */
import type { OutdoorWindow } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import { HEX, NIBBLE } from './windows.constants';
import type { LitPixels } from './windows.type';


const litPixels = ({ drawing, left, top, isMirrored, isFlipped }: OutdoorWindow, area: AreaPixels): LitPixels[] => drawing.glow.map((glow) => ({
  glow,
  cells: glow.rows.flatMap((line, y) => Array.from({ length: drawing.width }, (_, x) => x)
    .filter((x) => ((parseInt(line[Math.floor(x / NIBBLE)] ?? '0', HEX) >> (NIBBLE - 1 - (x % NIBBLE))) & 1) === 1)
    .map((x) => (top + (isFlipped ? drawing.height - 1 - y : y)) * area.width + left + (isMirrored ? drawing.width - 1 - x : x))),
}));

export { litPixels };
