/* @layer bridge-wasm @kind logic */
import type { LandBuilder } from '../../land-builder';
import { samePictures } from '../../land-builder';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import type { ShadowRenderer } from '../renderer';
import { changedCells } from './changed-cells';
import { changePlace } from './change-place';
import { createCrossing } from './create-crossing';
import { createPlaceShelf } from './create-place-shelf';
import { holdsGround } from './holds-ground';
import { isSliding } from './is-sliding';
import { isWaving } from './is-waving';
import { NO_AREA } from './live-scene.constants';
import type { FreshTiles, LivePlace, LivePlaces } from './live-scene.type';
import { createLookAhead } from './look-ahead';
import { madePlace } from './made-place';
import { standIn } from './stand-in';

const createLivePlaces = (renderer: ShadowRenderer, builder: LandBuilder): LivePlaces => {
  const now: { fresh: FreshTiles | null; isAnew: boolean; isThere: boolean } = { fresh: null, isAnew: false, isThere: false };
  const crossing = createCrossing(), shelf = createPlaceShelf(renderer), lookAhead = createLookAhead(renderer, builder);

  const change = (fresh: FreshTiles): void => {
    now.fresh = null;
    if (!shelf.shown().includes(fresh.place)) return;
    const changed = changePlace(renderer, fresh);
    if (changed) {
      builder.renew(fresh.place.scene, changed.scene, changed.words);
      shelf.replace(fresh.place, changed);
    } else now.isAnew = true;
  };

  const touch = (place: LivePlace, tiles: AreaTiles): boolean => {
    const changed = now.isAnew || !samePictures(place.pictures, tiles) ? [] : changedCells(place.words, tiles);
    if (changed.length > 0) now.fresh = { place, words: tiles.words.slice(), pixels: readAreaPixels(tiles), changed };
    return changed.length > 0;
  };

  const isDone = (place: LivePlace, area: number, tiles: AreaTiles): boolean => place.isFlat !== true && (holdsGround(place, tiles) || (place.area === area && touch(place, tiles)));

  const look = (project: ShadowCastingProject, { area, ...core }: CoreLightFrame): void => {
    const known = shelf.shown().filter((place) => place.project === project).at(-1), tiles = core.tiles();
    now.isThere = known?.area === area;
    if (!tiles) return;
    const order = { area, project, tiles };
    if (isWaving(core) ? standIn(shelf, order) : known && isDone(known, area, tiles)) {
      now.isThere = true;
      return;
    }
    const place = madePlace(builder, order, now.isAnew);
    if (place) {
      Object.assign(now, { isAnew: false, isThere: true });
      shelf.arrive(place, isSliding(core));
    } else now.isThere ||= !isSliding(core) && standIn(shelf, order);
  };

  const settle = ({ submodule, area }: CoreLightFrame, time: number): void => {
    const places = shelf.shown(), here = places.at(-1), isSettled = places.length > 1 && submodule === 0 && here?.area === area;
    if (crossing.isOver(isSettled, time) && here) shelf.show([here]);
  };

  return {
    list: shelf.shown,
    area: () => shelf.shown().at(-1)?.area ?? NO_AREA,
    isThere: () => now.isThere,
    lookAhead,
    follow: (project, core, time) => {
      if (now.fresh) change(now.fresh);
      else look(project, core);
      settle(core, time);
      if (shelf.shown().length === 1) lookAhead(project, core);
    },
    clear: () => {
      Object.assign(now, { fresh: null, isAnew: false, isThere: false });
      if (shelf.shown().length > 0) shelf.show([]);
    },
  };
};

export { createLivePlaces };
