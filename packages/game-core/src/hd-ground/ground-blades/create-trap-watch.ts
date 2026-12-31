/* @layer bridge-wasm @kind logic */
import { FORGET_MS, FRAME_MS, LARGE_TRAP, LEAST_WAY_PX, LONGEST_WAY_PX, SPARK, SPRITE_CAST, STOPPED_MS, TRAP_SIZE } from './ground-blades.constants';
import type { FoundTraps, KnownTrap, Point, Trap, TrapHit, TrapLook } from './ground-blades.type';
import { isWallAhead } from './is-wall-ahead';
import { sparkBurst } from './spark-burst';
import { trapPlace } from './trap-place';

const isMoving = (way: Point): boolean => Math.abs(way[0]) + Math.abs(way[1]) >= LEAST_WAY_PX;

const isJump = (way: Point): boolean => Math.abs(way[0]) + Math.abs(way[1]) > LONGEST_WAY_PX;

const wayFrom = (before: KnownTrap | undefined, at: Point): Point => (before ? [at[0] - before.at[0], at[1] - before.at[1]] : [0, 0]);

const turnsBack = (way: Point, before: Point): boolean => way[0] * before[0] + way[1] * before[1] < 0;

const createTrapWatch = (): ((look: TrapLook) => FoundTraps | null) => {
  const known = new Map<number, KnownTrap>(), now: { hits: TrapHit[] } = { hits: [] };

  const knownAt = (slot: number, at: Point): KnownTrap | undefined => {
    const last = known.get(slot);
    return isJump(wayFrom(last, at)) ? undefined : last;
  };

  const watch = ({ slot, size, at }: Trap, { tiles, time }: TrapLook): void => {
    const before = knownAt(slot, at), way = wayFrom(before, at);
    if (before && isMoving(before.way)) {
      const isStopped = !isMoving(way) && time - before.time >= STOPPED_MS;
      const isHit = size === LARGE_TRAP ? isStopped && isWallAhead(tiles, { at, size }, before.way) : turnsBack(way, before.way);
      if (isHit) now.hits.push({ at: before.at, way: before.way, size, time });
      else if (!isMoving(way)) return;
    }
    known.set(slot, { at, way, time });
  };

  return (look) => {
    const { core: { casts }, view, time } = look;
    for (const [slot, { time: seen }] of known) if (time - seen > FORGET_MS) known.delete(slot);
    const traps = casts.flatMap((cast, index): Trap[] => {
      const size = cast.kind === SPRITE_CAST ? TRAP_SIZE.get(cast.id) : undefined;
      return size && cast.right >= cast.left ? [{ number: index + 1, slot: cast.slot, size, at: trapPlace(cast, size, { view, before: known.get(cast.slot)?.at ?? null }) }] : [];
    });
    for (const trap of traps) watch(trap, look);
    now.hits = now.hits.filter((hit) => time - hit.time < SPARK.lives * FRAME_MS && time >= hit.time);
    return traps.length + now.hits.length > 0 ? { traps, bursts: now.hits.map((hit) => sparkBurst(hit, time)) } : null;
  };
};

export { createTrapWatch };
