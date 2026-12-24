/* @layer shared-hud @kind logic */
import { groundOf } from './ground-of';
import { locate } from './locate';
import { scopeAt } from './scope-at';
import type { HudMenuState } from '../menu-state.type';
import type { HudMenuSource } from '../menu-view.type';
import type { MenuMoment } from '../moment.type';

const momentOf = (state: HudMenuState, { menu, data, words, focused }: HudMenuSource): MenuMoment => {
  const ground = groundOf({ menu, state, data, words });
  const located = locate(focused, ground);
  return { ...ground, located, scope: scopeAt(ground, located) };
};

export { momentOf };
