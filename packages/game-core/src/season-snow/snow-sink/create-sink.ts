/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import type { Body } from '../snow-field';
import { FEET, FORGET_PICTURES, LANDED_PICTURES, MOVES, NOT_SUNK, SINK, SINK_STRENGTH } from './snow-sink.constants';

interface Standing {
  x: number;
  y: number;
  idle: number;
  sunk: number;
  way: number;
  landed: number;
  seen: number;
}

interface SinkFrame {
  casts: readonly CoreCast[];
  bodies: readonly Body[];
  top: number;
  depthAt: (x: number, y: number) => number;
}

const LINK_KIND = 16;

const keyOf = ({ kind, id, slot }: CoreCast): string => `${String(kind)}-${String(id)}-${String(slot)}`;

const gaitSink = ({ idle, way }: Standing, weight: number, moved: number): number => {
  if (idle > SINK.idleFrom) return SINK.idle;
  return moved > 0 ? Math.sin((way / (SINK.stride + weight * SINK.strideWeight)) * Math.PI) * SINK.step : 0;
};

const wantedSink = ({ x, y, weight }: Body, standing: Standing, moved: number, depthAt: SinkFrame['depthAt']): number => {
  const depth = FEET.reduce((sum, [across, down]) => sum + Math.min(SINK.mostDepth, depthAt(Math.round(x + across), Math.round(y + down))), 0) / FEET.length;
  const plain = (depth - 1) * SINK.share * (SINK.light + weight * SINK.weight) + gaitSink(standing, weight, moved) * Math.min(1, depth / SINK.full) + (standing.landed > 0 ? SINK.landed : 0);
  return Math.max(0, Math.min(weight < SINK.small ? SINK.smallMost : SINK.most, plain));
};

const createSink = (): ((frame: SinkFrame) => number[]) => {
  const now: { known: Map<string, Standing>; picture: number } = { known: new Map(), picture: 0 };

  const standingOf = ({ key, x, y }: Body): Standing => {
    const known = now.known.get(key);
    if (known && now.picture - known.seen <= FORGET_PICTURES) return known;
    const standing: Standing = { x, y, idle: 0, sunk: 0, way: 0, landed: 0, seen: now.picture };
    now.known.set(key, standing);
    return standing;
  };

  const sinkOf = (body: Body, depthAt: SinkFrame['depthAt']): number => {
    const standing = standingOf(body), moved = Math.hypot(body.x - standing.x, body.y - standing.y);
    Object.assign(standing, { x: body.x, y: body.y, way: standing.way + moved, seen: now.picture, idle: moved < MOVES ? standing.idle + 1 : 0, landed: body.landed > 0 ? LANDED_PICTURES : Math.max(0, standing.landed - 1) });
    standing.sunk = body.height > 0 ? 0 : standing.sunk + (wantedSink(body, standing, moved, depthAt) - standing.sunk) * SINK.pull;
    return standing.sunk;
  };

  return ({ casts, bodies, top, depthAt }) => {
    now.picture += 1;
    const byKey = new Map(bodies.map((body) => [body.key, body]));
    return casts.map((cast) => {
      const body = byKey.get(keyOf(cast));
      if (!body || body.gait === 'fly') return NOT_SUNK;
      const sunk = sinkOf(body, depthAt) * SINK_STRENGTH, foot = cast.kind === LINK_KIND ? body.y : Math.min(top + cast.bottom + 1, body.y + SINK.foot);
      return sunk < SINK.least ? NOT_SUNK : foot - sunk;
    });
  };
};

export { createSink };
