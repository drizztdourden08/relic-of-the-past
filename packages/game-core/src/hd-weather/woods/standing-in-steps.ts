/* @layer bridge-wasm @kind logic */
import { areaColors, readAreaPixels } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { floodGround } from './flood-ground';
import { groundKinds } from './ground-kinds';
import { landTiles } from './land-tiles';
import { openCells } from './open-cells';
import { openPixels } from './open-pixels';
import { risesOf } from './rises-of';
import { shareFeet } from './share-feet';
import { shelterOf } from './shelter-of';
import type { ColoredStanding, InSteps, StandingDraft } from './woods.type';

const goOn = (made: StandingDraft, tiles: AreaTiles): void => {
  if (made.pixels && made.rise) made.colors = areaColors(made.pixels, made.pixels.palette);
  else if (made.pixels && made.ground) made.rise = shareFeet(risesOf(made.ground, made.pixels.width), made.pixels.width);
  else if (made.pixels && made.open) made.ground = floodGround(made.pixels, made.open, groundKinds(made.pixels, made.open));
  else if (made.pixels) made.open = openPixels(made.pixels, openCells(tiles));
  else made.pixels = readAreaPixels(tiles);
};

const standingInSteps = (all: AreaTiles, area: number): InSteps<ColoredStanding> => {
  const tiles = landTiles(all, area);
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
