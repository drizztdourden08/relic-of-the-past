/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Select } from '@drizztdourden08/tessera/primitives';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import type { HudLayoutPickerProps } from './HudLayoutPicker.type';

const HudLayoutPicker = (props: HudLayoutPickerProps) => {
  const t = useT();
  const { value, layouts, disabled = false, label, onChange } = props;

  const groups = useMemo(() => {
    const optionsOf = (builtIn: boolean) => layouts
      .filter((layout) => layout.builtIn === builtIn)
      .map((layout) => ({ value: layout.id, label: layoutLabel(layout, t) }));
    return [
      { label: t('hud-editor:in-use.group.built-in'), options: optionsOf(true) },
      { label: t('hud-editor:in-use.group.own'), options: optionsOf(false) },
    ].filter((group) => group.options.length > 0);
  }, [layouts, t]);

  return <Select aria-label={label} value={value} groups={groups} disabled={disabled || layouts.length === 0} onChange={onChange} />;
};

export { HudLayoutPicker };
