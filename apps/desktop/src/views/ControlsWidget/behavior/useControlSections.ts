/* @layer renderer-widgets @kind hook */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import type { DisplayMapping } from '@app/input-display';
import { SNES_ACTION_MESSAGES } from '@app/views/ProfileHub/sub-components/controls-settings/action-defs.constants';
import type { ControlSectionData } from '../ControlsWidget.type';
import { classicSection } from './classic-section';
import { modernSections } from './modern-sections';

const useControlSections = (mapping: DisplayMapping | null): ControlSectionData[] => {
  const t = useT();
  const text = useText();
  return useMemo(() => {
    if (!mapping) return [];
    const { scheme, bindings } = mapping;
    if (scheme !== 'modern' || !bindings) return [classicSection({ mapping, nameOf: (button) => text(SNES_ACTION_MESSAGES[button]) })];
    return modernSections({ mapping, bindings, t });
  }, [mapping, t, text]);
};

export { useControlSections };
