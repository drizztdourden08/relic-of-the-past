/* @layer bridge-wasm @kind logic */
import { castKeys } from './cast-keys';
import { nextMover } from './next-mover';
import { placeOfCast } from './place-of-cast';
import { readBlowFacts } from './read-blow-facts';
import { BODY_KINDS, FACINGS, FORGET_PICTURES, LINK_PLACE, REACH, SPIN, SWING } from './season-movers.constants';
import type { Bang, Blade, BlowFacts, PastMover, Stir, StirFrame } from './season-movers.type';

const createStir = (): ((frame: StirFrame) => Stir) => {
  const now: { known: Map<string, PastMover>; picture: number; turned: number; off: ReadonlySet<number> } = { known: new Map(), picture: 0, turned: 0, off: new Set() };

  const bladeOf = ({ link: { x, y, facing, sword, swingFrame, isSpinning } }: BlowFacts): Blade | null => {
    const place = { x: x + LINK_PLACE.x, y: y + LINK_PLACE.middle }, ahead = FACINGS[facing] ?? 0, reach = REACH.least + sword * REACH.perSword;
    now.turned = isSpinning ? now.turned + 1 : 0;
    if (isSpinning) return { ...place, reach: reach + SPIN.further, angle: ahead + now.turned * SPIN.perPicture, arc: SPIN.arc };
    return sword > 0 && swingFrame > 0 ? { ...place, reach, angle: ahead + (swingFrame - SWING.middle) * SWING.perFrame, arc: SWING.arc } : null;
  };

  const newBangs = ({ bombs }: BlowFacts): Bang[] => {
    const before = now.off;
    now.off = new Set(bombs.flatMap(({ isOff }, slot) => (isOff ? [slot] : [])));
    return bombs.filter(({ isOff }, slot) => isOff && !before.has(slot)).map(({ x, y }) => ({ x, y }));
  };

  return ({ casts, left, top, ticks }) => {
    const facts = readBlowFacts();
    now.picture += 1;
    const bodies = casts.filter(({ kind, left: from, right }) => BODY_KINDS.has(kind) && right >= from), keys = castKeys(bodies);
    const movers = bodies.map((cast, at) => {
      const key = keys[at] ?? '', mover = nextMover(cast, { key, ...placeOfCast(cast, { left, top }, facts) }, { known: now.known.get(key), picture: now.picture, ticks });
      now.known.set(mover.key, mover);
      return mover;
    });
    for (const [key, { seen }] of now.known) if (now.picture - seen > FORGET_PICTURES) now.known.delete(key);
    return { movers, blade: facts ? bladeOf(facts) : null, bangs: facts ? newBangs(facts) : [] };
  };
};

export { createStir };
