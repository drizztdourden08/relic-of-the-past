/* @layer bridge-wasm @kind logic */
import { areaColors, readAreaPixels } from '../../shadow-casting/area-tiles';
import type { AreaPixels, AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { floodGround } from './flood-ground';
import { groundKinds } from './ground-kinds';
import { openCells } from './open-cells';
import { openPixels } from './open-pixels';
import { OPEN_SHARE } from './woods.constants';
import type { GroundLook, InSteps } from './woods.type';

const groundInSteps = (tiles: AreaTiles, area: number): InSteps<GroundLook> => {
  const made: { pixels: AreaPixels | null; open: Uint8Array | null; ground: Uint8Array | null } = { pixels: null, open: null, ground: null };
  return () => {
    const { pixels, open, ground } = made;
    if (!pixels) made.pixels = readAreaPixels(tiles);
    else if (!open) made.open = openPixels(pixels, openCells(tiles));
    else if (!ground) made.ground = floodGround(pixels, open, groundKinds(pixels, open, OPEN_SHARE), true);
    else return { area, width: pixels.width, height: pixels.height, home: areaHome(area), ground, colors: areaColors(pixels, pixels.palette) };
    return null;
  };
};

export { groundInSteps };
