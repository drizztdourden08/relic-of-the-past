/* @layer renderer-components @kind component */
import { outlineSummary } from '@app/hud-layout-editing/appearance-summary';
import { usePaintSwatch } from '@app/hud-layout-editing/palette';
import { HUD_WHITE } from '../HudLayoutEditor.constants';
import { MAX_OUTLINE_PX } from './AppearanceSection.constants';
import { PaintField } from './PaintField';
import { SubsectionGroup } from './SubsectionGroup';
import { ValueField } from './ValueField';
import type { StyleGroupProps } from './StyleGroup.type';
import { useT } from '@drizztdourden08/brock-react';

const OutlineGroup = (props: StyleGroupProps) => {
  const t = useT();
  const swatchOf = usePaintSwatch();
  const { style, setStyle, open, onToggle, onEnable, scope, insideRepeat } = props;
  const { outline } = style;

  return (
    <SubsectionGroup
      title={t('hud-editor:outline-group.title.outline')} summary={outlineSummary(outline, t)} swatch={swatchOf(outline?.color)}
      open={open} onToggle={onToggle} enabled={outline !== undefined}
      onEnabledChange={(on) => onEnable(on, { outline: on ? { width: 1, color: HUD_WHITE } : undefined })}
    >
      {outline && (
        <>
          <ValueField label={t('hud-editor:outline-group.label.width')} value={outline.width} onChange={(width) => setStyle({ outline: { ...outline, width } })} scope={scope} insideRepeat={insideRepeat} min={0} max={MAX_OUTLINE_PX} step={0.5} />
          <PaintField label={t('hud-editor:outline-group.label.colour')} value={outline.color} onChange={(color) => setStyle({ outline: { ...outline, color } })} scope={scope} insideRepeat={insideRepeat} />
        </>
      )}
    </SubsectionGroup>
  );
};

export { OutlineGroup };
