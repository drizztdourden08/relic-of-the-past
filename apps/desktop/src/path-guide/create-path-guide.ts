/* @layer renderer-lib @kind logic */
import { buildRibbonMesh, readPathCover, setPathView } from '@rotp/game-core';
import type { EmscriptenModule, RibbonCover, RibbonPoint, ViewportInfo } from '@rotp/game-core';
import { getCompletedChecks, onCompletedChecksChanged, onInventoryChanged } from '@app/game/tracker';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import { createPathFinder } from './create-path-finder';
import { legConfirmed } from './leg-confirmed';
import { legShape } from './leg-shape';
import { leaveWays, moveWays } from './move-ways';
import { DARK_LIGHT, FEET_DOWN, FEET_RIGHT, GROW_START, SETTLE_FRAMES, STRAY_PX, STRAY_SECONDS } from './path-guide.constants';
import type { DrawnWay, PathGuide, PathReply } from './path-guide.type';
import { readStand } from './read-stand';
import type { StandReading } from './read-stand';

const feetOf = ({ linkX, linkY }: ViewportInfo): RibbonPoint => ({ x: linkX + FEET_RIGHT, y: linkY + FEET_DOWN });

const placeNow = (): string => {
  const { isIndoors, roomIndex, overworldAreaIndex } = useGameUIStore.getState().map;
  return isIndoors ? `room:${roomIndex}` : `overworld:${overworldAreaIndex}`;
};

const createPathGuide = (core: EmscriptenModule, setCover: (cover: RibbonCover | null) => void): PathGuide => {
  const finder = createPathFinder();
  const store = usePathGuideStore;
  let ways: DrawnWay[] = [];
  let feet: RibbonPoint = { x: 0, y: 0 };
  let place = '';
  let still = 0;
  let strayed = 0;
  let asked = store.getState().asked;
  let isDue = false;
  let isBusy = false;
  let light = 1;
  let stopsAtHidden = true;

  const showLeg = (reply: PathReply, { field }: StandReading): void => {
    ways = leaveWays(ways);
    if (reply.kind !== 'leg' || !legConfirmed(field, reply.leg)) {
      store.getState().tell(reply.kind === 'unknown' ? 'unknown' : 'not-yet');
      return;
    }
    const { leg } = reply;
    const isHidden = stopsAtHidden && leg.hiddenAt !== null;
    store.getState().tell(isHidden ? 'hidden' : 'shown', leg.screens);
    const shape = legShape(leg, field.origin, stopsAtHidden);
    if (!shape) return;
    const mesh = buildRibbonMesh(shape.points, shape.whirls);
    const from = mesh.along(feet);
    light = leg.isDark ? DARK_LIGHT : 1;
    ways = [...ways, { mesh, from, grown: from + GROW_START, fade: 1, isLeaving: false }];
  };

  const look = async (target: string): Promise<void> => {
    isDue = false;
    const reading = readStand(core);
    if (!reading) return;
    isBusy = true;
    const cover = readPathCover(core);
    setCover(cover && { ...cover, origin: reading.field.origin });
    const lookedAt = place;
    const reply = await finder.ask({ ...reading.order, target });
    isBusy = false;
    if (store.getState().target !== target) return;
    if (lookedAt === place && still > 0) showLeg(reply, reading);
    else isDue = true;
  };

  const leave = (): void => {
    ways = leaveWays(ways);
    strayed = 0;
  };

  const settle = (viewport: ViewportInfo): void => {
    const next = viewport.isGameplay && viewport.submodule === 0 ? placeNow() : '';
    still = next !== '' && next === place ? still + 1 : 0;
    if (next === place) return;
    if (next !== '') isDue = true;
    place = next;
    leave();
  };

  const watchStray = (seconds: number): void => {
    const way = ways.find(({ isLeaving }) => !isLeaving);
    strayed = way && way.mesh.beside(feet) > STRAY_PX ? strayed + seconds : 0;
    if (strayed > STRAY_SECONDS) {
      strayed = 0;
      isDue = true;
    }
  };

  const mark = (): void => { isDue = true; };
  const takeNew = (): void => {
    const next = store.getState();
    if (next.target !== null && getCompletedChecks().has(next.target as `check-${number}`)) next.drop();
    if (next.asked === asked) return;
    asked = next.asked;
    isDue = true;
  };
  const stops = [onInventoryChanged(mark), onCompletedChecksChanged(mark)];
  setPathView(core, true);

  return {
    frame: ({ viewport, seconds, hidden }) => {
      stopsAtHidden = hidden === 'say';
      feet = feetOf(viewport);
      takeNew();
      settle(viewport);
      const { target } = store.getState();
      if (target === null) leave();
      else watchStray(seconds);
      if (target !== null && isDue && !isBusy && still > SETTLE_FRAMES) void look(target);
      ways = moveWays(ways, feet, seconds);
      return { ways, light };
    },
    stop: () => {
      stops.forEach((stop) => stop());
      finder.stop();
      setPathView(core, false);
      setCover(null);
    },
  };
};

export { createPathGuide };
