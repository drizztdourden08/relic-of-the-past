/* @layer bridge-wasm @kind logic */
import { askWoods } from './ask-woods';
import { makeWoods } from './make-woods';
import type { InSteps, WoodsMade, WoodsOrder } from './woods.type';

const NOTHING: WoodsMade = { look: null, standing: null };

const woodsAside = <T>(order: Omit<WoodsOrder, 'project'>, pick: (made: WoodsMade) => T | null): InSteps<T> => {
  const wish: WoodsOrder = { ...order, project: null };
  if (typeof Worker === 'undefined') return () => pick(makeWoods(wish));
  const now = { made: NOTHING };
  void askWoods(wish).then((made) => { now.made = made ?? NOTHING; });
  return () => pick(now.made);
};

export { woodsAside };
