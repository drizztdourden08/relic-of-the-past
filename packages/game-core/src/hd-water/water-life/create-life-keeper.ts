/* @layer bridge-wasm @kind logic */
import { footDrops } from '../../hd-weather/puddles/foot-drops';
import { NO_DROPS } from '../../hd-weather/puddles/puddles.constants';
import { blueCasts } from './blue-casts';
import { bodiesOf } from './bodies-of';
import { followBody } from './follow-body';
import type { Followed } from './follow-body.type';
import { footPushes } from './foot-pushes';
import { createFroth } from './froth';
import { isNewSplash } from './is-new-splash';
import { lifeLists } from './life-lists';
import { crownSplash, CROWNS, runOff } from './splashes';
import { pushesOf } from './pushes-of';
import { roomWetTile } from './room-wet-tile';
import { stampBody } from './stamp-body';
import { stripSplashes } from './strip-splashes';
import { wakesOf } from './wakes-of';
import { LINK, PARTS, PUSH_LIMIT } from './water-life.constants';
import type { Body, BodyPast, LifeFrame, LifeKeeper, Push, Splash, StampLayer } from './water-life.type';

const wadeOnFloor = (frame: LifeFrame, bodies: readonly Body[]): Body | undefined => {
  const link = bodies.find(({ cast }) => cast.kind === LINK);
  if (roomWetTile(frame, bodies) && link) Object.assign(link, { isAtWater: false, depth: 'dry', sunk: 0 } satisfies Partial<Body>);
  return link;
};

const dropsAt = ({ shown, places }: LifeFrame, link: Body | undefined): readonly number[] =>
  (shown.hasSplashes && link && places.some(({ isRoom }) => isRoom) ? footDrops(link.x, link.foot - 1) : NO_DROPS);

const stampMoved = (stamps: StampLayer, { shown, time }: LifeFrame, { body, past }: Pick<Followed, 'past'> & { body: Body }): void => {
  if (shown.hasWake && body.isAtWater && !body.isFlat && !body.isWhirl) stampBody(stamps, body, past, time);
  if (shown.hasSplashes && !body.isWhirl) runOff(stamps, body, time - past.roseAt);
};

const createLifeKeeper = (): LifeKeeper => {
  const pasts = new Map<string, BodyPast>(), froth = createFroth();
  let splashes: Splash[] = [];

  const stampSplashes = (layer: StampLayer, { left, top, time }: LifeFrame): void => {
    splashes = splashes.filter(({ kind, start }) => time >= start && time - start < CROWNS[kind].looks.length * CROWNS[kind].ms);
    for (const { kind, x, foot, radius, start } of splashes) {
      const phase = Math.floor((time - start) / CROWNS[kind].ms);
      crownSplash({ layer, x: Math.round(x - left), y: Math.round(foot - top) - 1, radius: Math.min(14, Math.max(4, radius)), phase, way: [0, 1] }, kind);
    }
  };

  const follow = (frame: LifeFrame, body: Body): Pick<Followed, 'past'> & { body: Body; pushes: Push[] } => {
    const before = pasts.get(body.key), { past, splash } = followBody(body, before, frame);
    pasts.set(body.key, past);
    const fresh = splash && frame.shown.hasSplashes && isNewSplash(splash, splashes) ? splash : null;
    if (fresh) splashes.push(fresh);
    return { body, past, pushes: pushesOf({ body, before, past, splash: fresh, shown: frame.shown }) };
  };

  return {
    follow: (frame) => {
      const { width, height, shown } = frame, bodies = bodiesOf(frame, blueCasts(frame));
      const drops = dropsAt(frame, wadeOnFloor(frame, bodies));
      const stamps: StampLayer = { data: new Uint8Array(width * height), width, height };
      stripSplashes(frame, bodies, stamps);
      const moved = bodies.map((body) => follow(frame, body));
      for (const one of moved) stampMoved(stamps, frame, one);
      const landed = froth.follow(frame, stamps);
      stampSplashes(stamps, frame);
      const list = new Float32Array(PUSH_LIMIT * PARTS);
      list.set([...moved.flatMap(({ pushes }) => pushes), ...landed, ...footPushes(frame)].slice(0, PUSH_LIMIT).flat());
      return { stamps, footDrops: drops, ...lifeLists(bodies.filter(({ cast }) => !cast.isHidden), shown), pushes: list, ...wakesOf(shown.hasWake ? moved : [], frame.places) };
    },
  };
};

export { createLifeKeeper };
