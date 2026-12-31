/* @layer bridge-wasm @kind logic */
import type { LandBuilder, LandOrder } from '../../land-builder';
import { landLimits, samePictures } from '../../land-builder';
import { copyTiles } from '../../land-builder/copy-tiles';
import { areaTilesNow, besideKnown, besideTiles, isFlying, isPreparing, landsAround, layersReady, waitsForBeside } from '../../fluid/place-tiles';
import { shownLands } from '../../fluid/shown-lands';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readAreaPixels } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import type { CoreLightFrame } from '../core-frame';
import { joinedScene, SEEN_BESIDE, windowInTime } from '../joined-land';
import type { Rect } from '../joined-land';
import type { ShadowRenderer } from '../renderer';
import { areaHome } from './area-home';
import { changedCells } from './changed-cells';
import { changePlace } from './change-place';
import { holdsGround } from './holds-ground';
import { AHEAD_PX, LONGEST_WAIT_MS, LOOK_AHEAD_FRAMES, NO_AREA } from './live-scene.constants';
import type { FreshTiles, JoinedPlaces, JoinedState, LivePlace, LiveView } from './live-scene.type';
import { landHeights } from './land-heights';
import { madePlace } from './made-place';
import { joinedFrame } from './joined-frame';

const seenRect = ({ left, top, width, height }: LiveView): Rect => ({ left, top, right: left + width, bottom: top + height });

const createJoinedPlaces = (renderer: ShadowRenderer, builder: LandBuilder): JoinedPlaces => {
  const known = new Map<number, LivePlace>(), anew = new Set<number>();
  const now: JoinedState = { project: null, window: null, wished: null, scene: null, laid: [], asked: [], fresh: null, area: NO_AREA, turn: 0, waitsFrom: null };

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

  const compare = (project: ShadowCastingProject, core: CoreLightFrame, area: number, tiles: AreaTiles | null): void => {
    if (!tiles || waitsForBeside(area)) return;
    const place = known.get(area), isWhole = !place || (place.beside ?? 0) >= besideKnown(core, area);
    if (place && isWhole && holdsGround(place, tiles)) return;
    if (!isWhole) anew.add(area);
    const changed = !place || anew.has(area) || !samePictures(place.pictures, tiles) ? [] : changedCells(place.words, tiles);
    if (place && changed.length > 0) now.fresh = { place, words: tiles.words.slice(), pixels: readAreaPixels(tiles), changed };
    else if (now.asked.length < builder.atOnce() || area === now.area) {
      const order = { area, project, tiles: copyTiles(tiles) };
      now.asked = [...now.asked.filter((asked) => asked.area !== area), { ...order, beside: besideTiles(core, area) }];
    }
  };

  const isAsked = (area: number): boolean => now.asked.some((order) => order.area === area);

  const build = (order: LandOrder): void => {
    const { area } = order, place = madePlace(builder, order, anew.has(area));
    if (!place) return;
    now.asked = now.asked.filter((asked) => asked !== order);
    anew.delete(area);
    known.set(area, place);
    if (place.aboveWater) landHeights.set(area, place.aboveWater);
  };

  const look = (project: ShadowCastingProject, core: CoreLightFrame, beside: readonly number[]): void => {
    if (now.fresh) return change(now.fresh);
    if (!isAsked(core.area)) compare(project, core, core.area, areaTilesNow(core, core.area, false));
    now.turn += 1;
    const next = beside.find((area) => !known.has(area) && !isAsked(area)) ?? beside[now.turn % Math.max(1, beside.length)];
    if (next !== undefined && !isAsked(next) && now.asked.length < builder.atOnce() && (known.has(core.area) || isFlying())) compare(project, core, next, areaTilesNow(core, next, known.has(next) || now.turn % LOOK_AHEAD_FRAMES !== 0));
    for (const order of now.asked) build(order);
  };

  const forget = (area: number): void => {
    known.delete(area);
    landHeights.delete(area);
  };

  const forgetFar = (wanted: readonly number[]): void => {
    for (const area of known.keys()) if (known.size > landLimits.places && !wanted.includes(area)) forget(area);
  };

  const lay = (view: LiveView, wanted: readonly number[]): void => {
    const window = windowInTime(now, seenRect(view), { reach: renderer.quality() === 'low' ? 'near' : 'full', isReady: (next) => renderer.prepareJoined({ window: next }) }), laid = wanted.flatMap((area) => known.get(area) ?? []);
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
    layersReady.delete('light');
    if (now.scene) renderer.setJoined(null);
    Object.assign(now, { window: null, wished: null, scene: null, laid: [], waitsFrom: null });
  };

  return {
    isThere: () => now.scene !== null && known.has(now.area),
    follow: (project, core, view, time) => {
      if (now.project !== project) [...known.keys()].forEach(forget);
      Object.assign(now, { project, area: core.area });
      layersReady.set('light', (area) => !project.screens[area] || now.laid.some((place) => place.area === area));
      const beside = landsAround(SEEN_BESIDE[renderer.quality() === 'low' ? 'near' : 'full'] + AHEAD_PX).filter((area) => project.screens[area]);
      look(project, core, beside);
      const wanted = [core.area, ...beside].sort((one, other) => one - other);
      forgetFar(wanted);
      if (!isPreparing() && isComplete(core.area, time)) lay(view, wanted);
    },
    frame: (frame) => (now.window && now.scene ? [joinedFrame(frame, now.window, now.scene, now.laid)] : []),
    clear,
    drop: () => {
      clear();
      [...known.keys()].forEach(forget);
      Object.assign(now, { asked: [], fresh: null });
    },
  };
};

export { createJoinedPlaces };
