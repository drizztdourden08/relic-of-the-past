/* @layer bridge-wasm @kind logic */
import { areaColors, readAreaPixels } from '../../shadow-casting/area-tiles';
import type { AreaPixels, AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { floodGround } from './flood-ground';
import { groundEntries } from './ground-entries';
import { openCells } from './open-cells';
import { openPixels } from './open-pixels';
import { risesOf } from './rises-of';
import { shareFeet } from './share-feet';
import { shelterOf } from './shelter-of';
import type { InSteps, Standing } from './woods.type';

interface StandingDraft {
  pixels: AreaPixels | null;
  open: Uint8Array | null;
  ground: Uint8Array | null;
  rise: Uint8Array | null;
  colors: Uint8ClampedArray<ArrayBuffer> | null;
}

const goOn = (made: StandingDraft, tiles: AreaTiles): void => {
  if (made.pixels && made.rise) made.colors = areaColors(made.pixels, made.pixels.palette);
  else if (made.pixels && made.ground) made.rise = shareFeet(risesOf(made.ground, made.pixels.width), made.pixels.width);
  else if (made.pixels && made.open) made.ground = floodGround(made.pixels, made.open, groundEntries(made.pixels, made.open));
  else if (made.pixels) made.open = openPixels(made.pixels, openCells(tiles));
  else made.pixels = readAreaPixels(tiles);
};

const standingInSteps = (tiles: AreaTiles, area: number): InSteps<Standing> => {
  const made: StandingDraft = { pixels: null, open: null, ground: null, rise: null, colors: null };
  return () => {
    const { pixels, rise, colors } = made;
    if (pixels && rise && colors) {
      const { width, height } = pixels;
      return { width, height, home: areaHome(area), rise, colors, shelter: shelterOf(rise, width, height) };
    }
    goOn(made, tiles);
    return null;
  };
};

export { standingInSteps };
