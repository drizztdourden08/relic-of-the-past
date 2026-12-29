/* @layer shared-hud @kind logic */
import { findPress } from '../presses';
import { groundOf } from './ground-of';
import { locate } from './locate';
import { scopeAt } from './scope-at';
import type { HudMenuState } from '../menu-state.type';
import type { HudMenuSource } from '../menu-view.type';
import type { MenuMoment } from '../moment.type';

const momentOf = (state: HudMenuState, { menu, data, words, focused, panel }: HudMenuSource): MenuMoment => {
  const ground = groundOf({ menu, state, data, words, panel });
  const located = locate(focused, ground);
  const moment = { ...ground, located, scope: scopeAt(ground, located) };
  const takesButton = findPress('slot-any', moment) ? 1 : 0;
  return { ...moment, scope: { ...moment.scope, numbers: { ...moment.scope.numbers, takes_button: takesButton } } };
};

export { momentOf };
