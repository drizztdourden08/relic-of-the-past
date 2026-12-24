/* @layer shared-hud @kind logic */
import { momentOf } from './moment';
import { findPress } from './presses';
import type { ResolvePress } from './menu-engine.type';

const resolvePress: ResolvePress = (on, state, source) => {
  const match = findPress(on, momentOf(state, source));
  return match && { press: match.press, level: match.level };
};

export { resolvePress };
