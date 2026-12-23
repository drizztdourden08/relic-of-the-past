/* @layer renderer-hud @kind logic */
import type { HudMenuValues } from '../../hud-menu-drawing.type';
import type { DrawInput } from './node-drawing.type';

const nodeValues = (input: DrawInput, own: HudMenuValues | undefined, hasFocus: boolean): HudMenuValues => {
  const { dataScope, menu } = input;
  if (!menu) return { numbers: dataScope, texts: {} };
  const focused = hasFocus ? 1 : own?.numbers.focused ?? 0;
  return {
    numbers: { ...dataScope, ...menu.values?.numbers, ...own?.numbers, focused },
    texts: { ...menu.values?.texts, ...own?.texts },
  };
};

export { nodeValues };
