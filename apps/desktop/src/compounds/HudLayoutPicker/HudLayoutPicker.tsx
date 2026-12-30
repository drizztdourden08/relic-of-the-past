/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Inline, Select } from '@drizztdourden08/tessera/primitives';
import { useLayoutAbout } from '@app/hooks/useLayoutAbout';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import { isLargeLayout, plainLayoutId } from '@rotp/hud';
import { hudPackIdOfLayout } from '@rotp/packs';
import type { HudLayout } from '@rotp/hud';
import { HudSizeToggle } from '../HudSizeToggle';
import type { HudLayoutPickerProps } from './HudLayoutPicker.type';

const HudLayoutPicker = (props: HudLayoutPickerProps) => {
  const t = useT();
  const { value, layouts, disabled = false, label, describe, onChange } = props;
  const aboutOf = useLayoutAbout(describe);

  const groups = useMemo(() => {
    const isImported = (layout: HudLayout): boolean => hudPackIdOfLayout(layout.id) !== null;
    const optionsOf = (belongs: (layout: HudLayout) => boolean) => layouts
      .filter((layout) => belongs(layout) && !isLargeLayout(layout.id))
      .map((layout) => ({ value: layout.id, label: layoutLabel(layout, t), description: aboutOf(layout) }));
    return [
      { label: t('hud-editor:in-use.group.built-in'), options: optionsOf((layout) => layout.builtIn && !isImported(layout)) },
      { label: t('hud-editor:in-use.group.imported'), options: optionsOf(isImported) },
      { label: t('hud-editor:in-use.group.own'), options: optionsOf((layout) => !layout.builtIn) },
    ].filter((group) => group.options.length > 0);
  }, [aboutOf, layouts, t]);

  return (
    <Inline gap="sm" align="center">
      <Select aria-label={label} value={plainLayoutId(value)} groups={groups} disabled={disabled || layouts.length === 0} onChange={onChange} />
      <HudSizeToggle layoutId={value} disabled={disabled} onChange={onChange} />
    </Inline>
  );
};

export { HudLayoutPicker };
