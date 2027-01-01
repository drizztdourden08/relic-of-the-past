/* @layer bridge-wasm @kind logic */
import { areaTilesNow, besideKnown, besideTiles, isFlying, waitsForBeside } from '../../fluid/place-tiles';
import type { LandBuilder } from '../../land-builder';
import { landLimits, samePictures } from '../../land-builder';
import { copyTiles } from '../../land-builder/copy-tiles';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import type { ShadowRenderer } from '../renderer';
import { changedCells } from './changed-cells';
import { changePlace } from './change-place';
import { createAskedLands } from './create-asked-lands';
import { holdsGround } from './holds-ground';
import { landHeights } from './land-heights';
import { LOOK_AHEAD_FRAMES } from './live-scene.constants';
import type { AskedLands, FreshTiles, KnownPlaces, LivePlace } from './live-scene.type';

const isWhole = (core: CoreLightFrame, { area, beside = 0 }: LivePlace): boolean => beside >= besideKnown(core, area);

const nextBeside = (beside: readonly number[], known: ReadonlyMap<number, LivePlace>, asked: AskedLands, turn: number): number | undefined => {
  const missing = beside.filter((area) => !known.has(area) && !asked.has(area));
  const choices = missing.length > 0 ? missing : beside;
  const at = turn % LOOK_AHEAD_FRAMES === 0 ? turn / LOOK_AHEAD_FRAMES : turn;
  return choices[at % Math.max(1, choices.length)];
};

const createKnownPlaces = (renderer: ShadowRenderer, builder: LandBuilder, onChange: (before: LivePlace, now: LivePlace) => void): KnownPlaces => {
  const known = new Map<number, LivePlace>(), anew = new Set<number>(), now = { turn: 0, patched: false };
  const asked = createAskedLands(builder);

  const change = ({ place, ...fresh }: FreshTiles): void => {
    now.patched = true;
    if (known.get(place.area) !== place) return;
    const changed = changePlace(renderer, { place, ...fresh });
    if (changed) {
      builder.renew(place.scene, changed.scene, changed.words);
      known.set(place.area, changed);
      onChange(place, changed);
    } else anew.add(place.area);
  };

  const changesOf = (place: LivePlace, tiles: AreaTiles): number[] => (!anew.has(place.area) && samePictures(place.pictures, tiles) ? changedCells(place.words, tiles) : []);

  const compare = (project: ShadowCastingProject, core: CoreLightFrame, area: number, tiles: AreaTiles): void => {
    const place = known.get(area);
    if (place && !isWhole(core, place)) anew.add(area);
    else if (place && holdsGround(place, tiles)) return;
    const changed = place ? changesOf(place, tiles) : [];
    if (place && changed.length > 0) change({ place, words: tiles.words.slice(), pixels: readAreaPixels(tiles), changed });
    else if (asked.hasRoom() || area === core.area) asked.ask({ area, project, tiles: copyTiles(tiles), beside: besideTiles(core, area) });
  };

  const lookAt = (project: ShadowCastingProject, core: CoreLightFrame, area: number, isKnown: boolean): void => {
    const isLive = area === core.area && !isFlying();
    const tiles = !isLive && waitsForBeside(area) ? null : areaTilesNow(core, area, isKnown);
    if (tiles) compare(project, core, area, tiles);
  };

  const take = (place: LivePlace): void => {
    anew.delete(place.area);
    known.set(place.area, place);
    if (place.aboveWater) landHeights.set(place.area, place.aboveWater);
  };

  const forget = (area: number): void => {
    known.delete(area);
    landHeights.delete(area);
  };

  const lookBeside = (project: ShadowCastingProject, core: CoreLightFrame, beside: readonly number[]): void => {
    if (now.patched || !asked.hasRoom() || !(known.has(core.area) || asked.has(core.area) || isFlying())) return;
    const turn = now.turn++, probe = turn % LOOK_AHEAD_FRAMES === 0;
    const next = nextBeside(beside, known, asked, turn);
    if (next === undefined || asked.has(next)) return;
    lookAt(project, core, next, known.has(next) || !probe);
  };

  return {
    take,
    get: (area) => known.get(area),
    look: (project, core, beside) => {
      now.patched = false;
      if (!asked.has(core.area)) lookAt(project, core, core.area, false);
      lookBeside(project, core, beside);
      asked.built((area) => anew.has(area)).forEach(take);
    },
    keep: (wanted) => { for (const area of known.keys()) if (known.size > landLimits.places && !wanted.includes(area)) forget(area); },
    drop: () => {
      [...known.keys()].forEach(forget);
      asked.clear();
      now.turn = 0;
      now.patched = false;
    },
  };
};

export { createKnownPlaces };
