/* @layer bridge-wasm @kind logic */
import { isPreparing, landingNow, landsAround, layersReady } from '../../fluid/place-tiles';
import type { LandBuilder } from '../../land-builder';
import { joinedScene, SEEN_BESIDE, windowInTime } from '../joined-land';
import type { LandReach, Rect } from '../joined-land';
import type { ShadowRenderer } from '../renderer';
import { areaHome } from './area-home';
import { createKnownPlaces } from './create-known-places';
import { joinedFrame } from './joined-frame';
import { holdsGround } from './holds-ground';
import { AHEAD_PX, NO_AREA } from './live-scene.constants';
import type { JoinedPlaces, JoinedState, LivePlace, LiveView } from './live-scene.type';

const seenRect = ({ left, top, width, height }: LiveView): Rect => ({ left, top, right: left + width, bottom: top + height });

const createJoinedPlaces = (renderer: ShadowRenderer, builder: LandBuilder): JoinedPlaces => {
  const now: JoinedState = { project: null, window: null, wished: null, scene: null, laid: [], area: NO_AREA }, reach = (): LandReach => (renderer.quality() === 'low' ? 'near' : 'full');
  const known = createKnownPlaces(renderer, builder, (before, changed) => {
    now.laid = now.laid.map((one) => (one === before ? changed : one));
    now.scene = now.scene && { ...now.scene, pieces: now.scene.pieces?.map((piece) => (piece.scene === before.scene ? { ...piece, scene: changed.scene } : piece)) ?? [] };
  });

  const isAsLaid = (window: Rect, laid: readonly LivePlace[]): boolean => window === now.window && laid.length === now.laid.length && laid.every((place, at) => place === now.laid[at]);

  const lay = (view: LiveView, wanted: readonly number[]): void => {
    const window = windowInTime(now, seenRect(view), { reach: reach(), isReady: (next) => renderer.prepareJoined({ window: next }) }), laid = wanted.flatMap((area) => known.get(area) ?? []);
    if (now.scene && isAsLaid(window, laid)) return;
    now.window = window;
    now.laid = laid;
    now.scene = joinedScene(window, laid.map(({ area, scene }) => ({ area, home: areaHome(area), scene })));
    renderer.setJoined({ window, scene: now.scene });
  };

  const clear = (): void => {
    if (landingNow.area < 0) ['light', 'lightLaid'].forEach((name) => layersReady.delete(name));
    if (now.scene) renderer.setJoined(null);
    Object.assign(now, { window: null, wished: null, scene: null, laid: [] });
  };

  return {
    isThere: () => now.scene !== null && known.get(now.area) !== undefined,
    follow: (project, core, view, exit) => {
      if (now.project !== project) known.drop();
      Object.assign(now, { project, area: core.area });
      layersReady.set('light', (area) => !project.screens[area] || now.laid.some((place) => place.area === area));
      const beside = landsAround(SEEN_BESIDE[reach()] + AHEAD_PX).filter((area) => project.screens[area]);
      if (exit && exit.area === core.area && exit.project === project && !known.get(core.area)) {
        const tiles = core.tiles();
        if (tiles && holdsGround(exit, tiles)) known.take(exit);
      }
      known.look(project, core, beside);
      const wanted = [core.area, ...beside].sort((one, other) => one - other);
      known.keep(wanted);
      if (!isPreparing() && known.get(core.area)) lay(view, wanted);
    },
    frame: (frame) => (now.window && now.scene ? [joinedFrame(frame, now.window, now.scene, now.laid)] : []),
    clear,
    drop: () => {
      clear();
      known.drop();
    },
  };
};

export { createJoinedPlaces };
