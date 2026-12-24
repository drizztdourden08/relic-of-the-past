/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { enterRepeat } from './enter-repeat';
import type { HudMenuEntry } from '../../menu/menu-data.type';
import type { HudRepeatSpec } from '../../types/hud-node';
import type { MenuState } from '../expand.type';

const itemTexts = ({ texts }: HudMenuEntry): Record<string, string> => (
  Object.fromEntries(Object.entries(texts).map(([name, text]) => [`item.${name}`, text]))
);

const enterEntry = (spec: HudRepeatSpec, entry: HudMenuEntry, state: MenuState): MenuState => {
  const { pass } = state;
  const scope = { ...state.scope, ...entry.numbers };
  const item = resolveValue({ from: 'data', expr: spec.item ?? 'index' }, scope);
  const texts = {
    ...pass.texts, ...itemTexts(entry), 'slot.name': pass.menu.slotName(entry.numbers.slot ?? 0),
  };
  return {
    ...state, scope: { ...scope, item }, insideRepeat: true, pass: { ...enterRepeat(pass, spec.child, entry.id), texts },
  };
};

export { enterEntry };
