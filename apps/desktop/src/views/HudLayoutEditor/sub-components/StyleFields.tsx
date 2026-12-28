/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Box, Field, Toggle } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { shadowListSummary } from '@app/hud-layout-editing/appearance-summary';
import { BackgroundGroup } from './BackgroundGroup';
import { BorderGroup } from './BorderGroup';
import { CornerFields } from './CornerFields';
import { FrameGroup } from './FrameGroup';
import { OutlineGroup } from './OutlineGroup';
import { RadiusFields } from './RadiusFields';
import { ShadowListEditor } from './ShadowListEditor';
import { StyleArtGroup } from './StyleArtGroup';
import { TintGroup } from './TintGroup';
import type { HudBoxStyle } from '@rotp/hud';
import type { StyleFieldsProps } from './StyleFields.type';

const StyleFields = (props: StyleFieldsProps) => {
  const t = useT();
  const { boxStyle: style, setStyle, scope, insideRepeat } = props;
  const [openKey, setOpenKey] = useState<string | null>(null);
  const toggle = (key: string): void => setOpenKey((prev) => (prev === key ? null : key));
  const enable = (key: string, on: boolean, patch: HudBoxStyle): void => {
    setOpenKey(on ? key : (prev) => (prev === key ? null : prev));
    setStyle(patch);
  };
  const groupProps = (key: string) => ({
    style, setStyle, scope, insideRepeat, open: openKey === key, onToggle: () => toggle(key),
    onEnable: (on: boolean, patch: HudBoxStyle) => enable(key, on, patch),
  });

  return (
    <Box className="hud-inspect__group">
      <BackgroundGroup {...groupProps('background')} />
      <FrameGroup {...groupProps('frame')} />
      <StyleArtGroup part="picture" {...groupProps('picture')} />
      <StyleArtGroup part="texture" {...groupProps('texture')} />
      <BorderGroup {...groupProps('border')} />
      <OutlineGroup {...groupProps('outline')} />
      <TintGroup {...groupProps('tint')} />

      <Field size="sm" label={t('hud-editor:appearance.shadows', { summary: shadowListSummary(style.shadow ?? [], t) })}>
        <ShadowListEditor value={style.shadow} onChange={(shadow) => setStyle({ shadow })} scope={scope} insideRepeat={insideRepeat} openKey={openKey} onToggleKey={toggle} />
      </Field>

      <RadiusFields boxStyle={style} setStyle={setStyle} scope={scope} insideRepeat={insideRepeat} />
      <CornerFields corner={style.corner} onChange={(corner) => setStyle({ corner })} />

      <Toggle size="sm" checked={style.clip === true} label={t('hud-editor:appearance-section.label.clip-children')} onChange={(clip) => setStyle({ clip: clip ? true : undefined })} />
    </Box>
  );
};

export { StyleFields };
