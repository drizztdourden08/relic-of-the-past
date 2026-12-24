/* @layer renderer-components @kind logic */
import type { ExtraVerb } from '@rotp/input-mapping';
import { playableMenus } from '@app/hud/layout-menu';
import { EXTRA_PRESSES } from '@app/input/menu-presses';
import { QUICK_VERBS } from './extra-verbs.constants';
import type { ExtraVerbsShownArgs } from './extra-verbs-shown.type';

const extraVerbsShown = ({ layout, vanillaSafe }: ExtraVerbsShownArgs): readonly ExtraVerb[] => {
  if (vanillaSafe) return [];
  const { menu, quick } = playableMenus(layout);
  const pressed = EXTRA_PRESSES.filter(([press]) => menu !== null || quick?.cancel === press).map(([, verb]) => verb);
  return [...(quick ? QUICK_VERBS : []), ...pressed];
};

export { extraVerbsShown };
