/* @layer renderer-components @kind logic */
import { layoutHud } from '@rotp/hud';
import type { HudLayout, HudMenuLayoutInput, HudNode } from '@rotp/hud';
import { PROBE } from './menu-trouble.constants';
import type { MenuScreen, MenuTrouble } from './menu-trouble.type';
import { nestedIn } from './nested-in';

type Fails = (node: HudNode) => boolean;

const failsAlone = (layout: HudLayout, { data, size, words, filledSlots }: HudMenuLayoutInput): Fails => (node) => {
  const screen = node.kind === 'container' ? node : { ...PROBE, children: [node] };
  try {
    layoutHud({ ...layout, parts: undefined, palette: undefined, screen }, size, { scope: data.numbers, words, filledSlots });
    return false;
  } catch {
    return true;
  }
};

const innermost = (node: HudNode, fails: Fails): HudNode => {
  const inner = nestedIn(node).find(fails);
  return inner ? innermost(inner, fails) : node;
};

const failedScreen = (
  chain: readonly MenuScreen[], layout: HudLayout, input: HudMenuLayoutInput,
): MenuTrouble | null => {
  const fails = failsAlone(layout, input);
  const broken = chain.find(({ root }) => fails(root));
  const shown = broken ?? chain.at(-1);
  if (!shown) return null;
  return { code: 'failed', screen: shown.key, element: (broken ? innermost(broken.root, fails) : shown.root).id };
};

export { failedScreen };
