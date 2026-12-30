/* @layer bridge-wasm @kind logic */
import { readAreaPixels } from '../../shadow-casting/area-tiles';
import type { AreaPixels, AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { floodGround } from './flood-ground';
import { groundEntries } from './ground-entries';
import { openCells } from './open-cells';
import { openPixels } from './open-pixels';
import { risesOf } from './rises-of';
import type { InSteps, Standing } from './woods.type';

interface StandingDraft {
  pixels: AreaPixels | null;
  open: Uint8Array | null;
  ground: Uint8Array | null;
}

const goOn = (made: StandingDraft, tiles: AreaTiles): void => {
  if (made.pixels && made.open) made.ground = floodGround(made.pixels, made.open, groundEntries(made.pixels, made.open));
  else if (made.pixels) made.open = openPixels(made.pixels, openCells(tiles));
  else made.pixels = readAreaPixels(tiles);
};

const standingInSteps = (tiles: AreaTiles, area: number): InSteps<Standing> => {
  const made: StandingDraft = { pixels: null, open: null, ground: null };
  return () => {
    const { pixels, ground } = made;
    if (pixels && ground) return { width: pixels.width, height: pixels.height, home: areaHome(area), rise: risesOf(ground, pixels.width) };
    goOn(made, tiles);
    return null;
  };
};

export { standingInSteps };
