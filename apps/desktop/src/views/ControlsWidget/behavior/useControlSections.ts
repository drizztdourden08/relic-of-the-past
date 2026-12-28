/* @layer renderer-widgets @kind hook */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { liveSettingsNow } from '@app/game/live-settings';
import { functionBindings } from '@app/input/function-bindings';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { SNES_ACTION_MESSAGES } from '@app/views/ProfileHub/sub-components/controls-settings/action-defs.constants';
import { extraVerbsShown } from '@app/views/ProfileHub/sub-components/controls-settings/extra-verbs-shown';
import type { ControlSectionData } from '../ControlsWidget.type';
import { classicSection } from './classic-section';
import { modernSections } from './modern-sections';
import { useInputSetup } from './useInputSetup';

const useControlSections = (): ControlSectionData[] => {
  const t = useT();
  const text = useText();
  const setup = useInputSetup();
  const { scheme, bindings, assignments } = useControlSchemeStore();
  const layout = useHudLayoutStore((s) => s.layout);
  const others = functionBindings(getInputManager().getFunctionMappings());
  const vanillaSafe = liveSettingsNow()?.vanillaSafe === true;

  return useMemo(() => {
    if (scheme !== 'modern' || !bindings) return [classicSection({ setup, nameOf: (button) => text(SNES_ACTION_MESSAGES[button]) })];
    return modernSections({ setup, bindings, assignments, others, extraVerbs: extraVerbsShown({ layout, vanillaSafe }), t });
  }, [setup, scheme, bindings, assignments, others, layout, vanillaSafe, t, text]);
};

export { useControlSections };
