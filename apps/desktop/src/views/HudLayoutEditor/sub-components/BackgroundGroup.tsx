/* @layer renderer-components @kind component */
import { paintText } from '@app/hud-layout-editing/appearance-summary';
import { usePaintSwatch } from '@app/hud-layout-editing/palette';
import { HUD_BLACK } from '../HudLayoutEditor.constants';
import { PaintField } from './PaintField';
import { SubsectionGroup } from './SubsectionGroup';
import type { StyleGroupProps } from './StyleGroup.type';
import { useT } from '@drizztdourden08/brock-react';

const BackgroundGroup = (props: StyleGroupProps) => {
  const t = useT();
  const swatchOf = usePaintSwatch();
  const { style, setStyle, open, onToggle, onEnable, scope, insideRepeat } = props;
  const { background } = style;

  return (
    <SubsectionGroup
      title={t('hud-editor:background-group.title.background')}
      summary={background === undefined ? t('hud-editing:summary.off') : paintText(background, t)}
      swatch={swatchOf(background)} open={open} onToggle={onToggle}
      enabled={background !== undefined}
      onEnabledChange={(on) => onEnable(on, { background: on ? HUD_BLACK : undefined })}
    >
      {background !== undefined && (
        <PaintField
          value={background} onChange={(next) => setStyle({ background: next })}
          scope={scope} insideRepeat={insideRepeat} kinds
        />
      )}
    </SubsectionGroup>
  );
};

export { BackgroundGroup };
