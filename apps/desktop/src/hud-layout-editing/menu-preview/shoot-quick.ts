/* @layer renderer-components @kind logic */
import { layoutQuick, openQuick } from '@rotp/hud';
import type { HudMenuLayoutInput, HudQuickMenu } from '@rotp/hud';
import type { MenuShot } from './menu-preview.type';

const shootQuick = (quick: HudQuickMenu, input: HudMenuLayoutInput): MenuShot => {
  const { data, words } = input;
  const state = openQuick({ quick, data, words });
  const placed = layoutQuick(quick, state, input);
  const focus = placed.find(({ id }) => id.endsWith(`#${state.entry ?? ''}`))?.id ?? null;
  return { placed, focus, numbers: data.numbers, veil: quick.veil };
};

export { shootQuick };
