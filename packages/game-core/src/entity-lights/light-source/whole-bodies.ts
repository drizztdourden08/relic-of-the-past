/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting';
import type { LightPart } from '../light-parts';
import type { WholeBody } from './light-source.type';

const sizeOf = ({ left, right, top, bottom }: CoreCast): number => Math.max(0, right - left) * Math.max(0, bottom - top);

const wholeBodies = (casts: readonly CoreCast[], parts: ReadonlyMap<number, LightPart[]>): WholeBody[] => {
  const bodies = new Map<string, WholeBody>();
  for (const [at, cast] of casts.entries()) {
    const own = parts.get(at + 1), key = `${cast.kind}-${cast.slot}`, known = bodies.get(key);
    if (!own) continue;
    const largest = known && sizeOf(known.cast) >= sizeOf(cast) ? known : { cast, at };
    bodies.set(key, { cast: largest.cast, at: largest.at, own: [...(known?.own ?? []), ...own] });
  }
  return [...bodies.values()];
};

export { wholeBodies };
