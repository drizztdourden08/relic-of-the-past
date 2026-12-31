/* @layer bridge-wasm @kind logic */
import { FORGET_MS, FRAME_MS, JOLT_FRAMES, LARGE_TRAP, LEAST_RUN_PX, LEAST_WAY_PX, LONGEST_WAY_PX, SPARK, SPRITE_CAST, STOPPED_MS, TRAP_SIZE } from './ground-blades.constants';
import type { FoundTraps, KnownTrap, Point, Trap, TrapHit, TrapLook } from './ground-blades.type';
import { HUB_STEPS } from './hub-steps.constants';
import { isWallAhead } from './is-wall-ahead';
import { sparkBurst } from './spark-burst';
import { trapPlace } from './trap-place';
import { turnHub } from './turn-hub';

const pathOf = (way: Point): number => Math.abs(way[0]) + Math.abs(way[1]);

const wayFrom = (before: KnownTrap | undefined, at: Point): Point => (before ? [at[0] - before.at[0], at[1] - before.at[1]] : [0, 0]);

const turnsBack = (way: Point, before: Point): boolean => way[0] * before[0] + way[1] * before[1] < 0;

const isShaking = ({ turn }: KnownTrap, run: number): boolean => turn === 0 && run <= LEAST_WAY_PX;

const createTrapWatch = (): ((look: TrapLook) => FoundTraps | null) => {
  const known = new Map<number, KnownTrap>(), now: { hits: TrapHit[] } = { hits: [] };

  const knownAt = (slot: number, at: Point): KnownTrap | undefined => {
    const last = known.get(slot);
    return pathOf(wayFrom(last, at)) > LONGEST_WAY_PX ? undefined : last;
  };

  const isHit = ({ size, at }: Trap, way: Point, before: KnownTrap, { tiles, time, isFrozen }: TrapLook): boolean => {
    if (isFrozen || before.run < LEAST_RUN_PX) return false;
    if (size !== LARGE_TRAP && turnsBack(way, before.way)) return true;
    return pathOf(way) < LEAST_WAY_PX && time - before.time >= STOPPED_MS && isWallAhead(tiles, { at, size }, before.way);
  };

  const watch = (trap: Trap, look: TrapLook): void => {
    const { slot, size, at } = trap, { time } = look, before = knownAt(slot, at), way = wayFrom(before, at);
    if (before && pathOf(before.way) >= LEAST_WAY_PX) {
      if (isHit(trap, way, before, look)) now.hits.unshift({ slot, at: before.at, way: before.way, size, time, isStuck: pathOf(way) < LEAST_WAY_PX });
      else if (pathOf(way) < LEAST_WAY_PX) {
        known.set(slot, { ...before, seen: time });
        return;
      }
    }
    const run = pathOf(way) + (before && !turnsBack(way, before.way) ? before.run : 0), isAtRest = !before || isShaking(before, run);
    known.set(slot, { at, way, time, run, seen: time, turn: isAtRest ? 0 : turnHub(before, way, now.hits.find((hit) => hit.slot === slot), time) });
  };

  const shownNow = (trap: Trap, time: number): Trap => {
    const step = (Math.floor(known.get(trap.slot)?.turn ?? 0) + HUB_STEPS) % HUB_STEPS, hit = now.hits.find(({ slot }) => slot === trap.slot);
    if (!hit || trap.size === LARGE_TRAP || time - hit.time >= JOLT_FRAMES * FRAME_MS) return { ...trap, step };
    return { ...trap, step, at: [trap.at[0] + Math.sign(hit.way[0]), trap.at[1] + Math.sign(hit.way[1])] };
  };

  return (look) => {
    const { core: { casts }, view, time } = look;
    for (const [slot, { seen }] of known) if (time - seen > FORGET_MS) known.delete(slot);
    const traps = casts.flatMap((cast, index): Trap[] => {
      const size = cast.kind === SPRITE_CAST ? TRAP_SIZE.get(cast.id) : undefined;
      return size && cast.right >= cast.left ? [{ number: index + 1, slot: cast.slot, size, step: 0, at: trapPlace(cast, size, { view, before: known.get(cast.slot)?.at ?? null }) }] : [];
    });
    for (const trap of traps) watch(trap, look);
    now.hits = now.hits.filter((hit) => time - hit.time < SPARK.lives * FRAME_MS && time >= hit.time);
    return traps.length + now.hits.length > 0 ? { traps: traps.map((trap) => shownNow(trap, time)), bursts: now.hits.map((hit) => sparkBurst(hit, time)) } : null;
  };
};

export { createTrapWatch };
