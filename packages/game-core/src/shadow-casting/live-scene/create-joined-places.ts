/* @layer bridge-wasm @kind logic */
import type { LandBeside, LandBuilder } from '../../land-builder';
import { samePictures } from '../../land-builder';
import { copyTiles } from '../../land-builder/copy-tiles';
import { openBeside, placeSources, placeTiles } from '../../fluid/place-tiles';
import { shownLands } from '../../fluid/shown-lands';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import { joinedScene, SEEN_BESIDE, windowOver } from '../joined-land';
import type { Rect } from '../joined-land';
import type { ShadowRenderer } from '../renderer';
import { areaHome } from './area-home';
import { changedCells } from './changed-cells';
import { changePlace } from './change-place';
import { holdsGround } from './holds-ground';
import { AHEAD_PX, KEPT_PLACES, LONGEST_WAIT_MS, LOOK_AHEAD_FRAMES, NO_AREA } from './live-scene.constants';
import type { FreshTiles, JoinedPlaces, JoinedState, LivePlace, LiveView } from './live-scene.type';
import { landHeights } from './land-heights';
import { madePlace } from './made-place';
import { joinedFrame } from './joined-frame';

const seenRect = ({ left, top, width, height }: LiveView): Rect => ({ left, top, right: left + width, bottom: top + height });

const createJoinedPlaces = (renderer: ShadowRenderer, builder: LandBuilder): JoinedPlaces => {
  const known = new Map<number, LivePlace>(), anew = new Set<number>();
  const now: JoinedState = { project: null, window: null, scene: null, laid: [], asked: null, fresh: null, area: NO_AREA, turn: 0, waitsFrom: null };

  const change = ({ place, ...fresh }: FreshTiles): void => {
    now.fresh = null;
    if (known.get(place.area) !== place) return;
    const changed = changePlace(renderer, { place, ...fresh });
    if (changed) {
      builder.renew(place.scene, changed.scene, changed.words);
      known.set(place.area, changed);
      now.laid = now.laid.map((one) => (one === place ? changed : one));
      now.scene = now.scene && { ...now.scene, pieces: now.scene.pieces?.map((piece) => (piece.scene === place.scene ? { ...piece, scene: changed.scene } : piece)) ?? [] };
    } else anew.add(place.area);
  };

  const besideOf = (core: CoreLightFrame, area: number): readonly LandBeside[] => openBeside(area).flatMap((next): LandBeside[] => {
    const tiles = next === core.area ? core.tiles() : placeTiles(next) ?? core.nextTiles(next);
    return tiles ? [{ area: next, tiles: copyTiles(tiles) }] : [];
  });

  const compare = (project: ShadowCastingProject, core: CoreLightFrame, area: number, tiles: AreaTiles | null): void => {
    if (!tiles) return;
    const place = known.get(area);
    if (place && holdsGround(place, tiles)) return;
    const changed = !place || anew.has(area) || !samePictures(place.pictures, tiles) ? [] : changedCells(place.words, tiles);
    if (place && changed.length > 0) now.fresh = { place, words: tiles.words.slice(), pixels: readAreaPixels(tiles), changed };
    else if (now.asked === null || area === now.area) {
      const order = { area, project, tiles: copyTiles(tiles) };
      now.asked = { ...order, beside: besideOf(core, area) };
    }
  };

  const build = (): void => {
    if (!now.asked) return;
    const { area } = now.asked, place = madePlace(builder, now.asked, anew.has(area));
    if (!place) return;
    now.asked = null;
    anew.delete(area);
    known.set(area, place);
    if (place.aboveWater) landHeights.set(area, place.aboveWater);
  };

  const look = (project: ShadowCastingProject, core: CoreLightFrame, beside: readonly number[]): void => {
    if (now.fresh) return change(now.fresh);
    if (now.asked?.area !== core.area) compare(project, core, core.area, core.tiles());
    now.turn += 1;
    const next = beside.find((area) => !known.has(area)) ?? beside[now.turn % Math.max(1, beside.length)];
    if (next !== undefined && !now.asked && known.has(core.area)) {
      const isAhead = !known.has(next) && core.submodule === 0 && now.turn % LOOK_AHEAD_FRAMES === 0;
      compare(project, core, next, placeTiles(next) ?? (isAhead ? core.nextTiles(next) : null));
    }
    build();
  };

  const forget = (area: number): void => {
    known.delete(area);
    landHeights.delete(area);
  };

  const forgetFar = (wanted: readonly number[]): void => {
    for (const area of known.keys()) if (known.size > KEPT_PLACES && !wanted.includes(area)) forget(area);
  };

  const lay = (view: LiveView, wanted: readonly number[]): void => {
    const window = windowOver(seenRect(view), renderer.quality() === 'low' ? 'near' : 'full', now.window), laid = wanted.flatMap((area) => known.get(area) ?? []);
    if (now.scene && window === now.window && laid.length === now.laid.length && laid.every((place, at) => place === now.laid[at])) return;
    now.window = window;
    now.laid = laid;
    now.scene = joinedScene(window, laid.map(({ area, scene }) => ({ area, home: areaHome(area), scene })));
    renderer.setJoined({ window, scene: now.scene });
  };

  const isComplete = (area: number, time: number): boolean => {
    if (!known.has(area)) return false;
    now.waitsFrom ??= time;
    return now.scene !== null || time - now.waitsFrom > LONGEST_WAIT_MS || shownLands().every((land) => known.has(land));
  };

  const clear = (): void => {
    if (now.scene) renderer.setJoined(null);
    Object.assign(now, { window: null, scene: null, laid: [], waitsFrom: null });
  };

  return {
    isThere: () => now.scene !== null && known.has(now.area),
    follow: (project, core, view, time) => {
      if (now.project !== project) [...known.keys()].forEach(forget);
      Object.assign(now, { project, area: core.area });
      const beside = placeSources.around(SEEN_BESIDE[renderer.quality() === 'low' ? 'near' : 'full'] + AHEAD_PX).filter((area) => project.screens[area]);
      look(project, core, beside);
      const wanted = [core.area, ...beside].sort((one, other) => one - other);
      forgetFar(wanted);
      if (isComplete(core.area, time)) lay(view, wanted);
    },
    frame: (frame) => (now.window && now.scene ? [joinedFrame(frame, now.window, now.scene, now.laid)] : []),
    clear,
    drop: () => {
      clear();
      [...known.keys()].forEach(forget);
      Object.assign(now, { asked: null, fresh: null });
    },
  };
};

export { createJoinedPlaces };
