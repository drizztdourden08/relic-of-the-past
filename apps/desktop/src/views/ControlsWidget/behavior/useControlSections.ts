/* @layer renderer-widgets @kind hook */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import type { DisplayMapping } from '@app/input-display';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { SNES_ACTION_MESSAGES } from '@app/views/ProfileHub/sub-components/controls-settings/action-defs.constants';
import type { ControlSectionData } from '../ControlsWidget.type';
import { classicSection } from './classic-section';
import { menuBindings } from './menu-bindings';
import { modernSections } from './modern-sections';

const useControlSections = (mapping: DisplayMapping | null): ControlSectionData[] => {
  const t = useT();
  const text = useText();
  const roleButtons = useHudLayoutStore((s) => s.layout.menu?.roleButtons === true);
  return useMemo(() => {
    if (!mapping) return [];
    const { scheme, bindings } = mapping;
    if (scheme !== 'modern' || !bindings) return [classicSection({ mapping, nameOf: (button) => text(SNES_ACTION_MESSAGES[button]) })];
    return modernSections({ mapping, bindings: menuBindings(mapping, bindings, roleButtons), t });
  }, [mapping, roleButtons, t, text]);
};

export { useControlSections };
