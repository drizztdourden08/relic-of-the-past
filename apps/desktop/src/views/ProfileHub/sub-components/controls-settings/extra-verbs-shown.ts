/* @layer renderer-components @kind logic */
import type { ExtraVerb } from '@rotp/input-mapping';
import { playableMenus } from '@app/hud/layout-menu';
import type { ExtraVerbsShownArgs } from './extra-verbs-shown.type';

const extraVerbsShown = ({ layout, vanillaSafe }: ExtraVerbsShownArgs): readonly ExtraVerb[] => {
  if (vanillaSafe) return [];
  const { menu, quick } = playableMenus(layout);
  const triggers: ExtraVerb[] = ['triggerLeft', 'triggerRight'];
  const cancelsWithTrigger = quick?.cancel === 'trigger-left' || quick?.cancel === 'trigger-right';
  return [
    ...(quick ? ['quickMenu' as const] : []),
    ...(menu || cancelsWithTrigger ? triggers : []),
  ];
};

export { extraVerbsShown };
