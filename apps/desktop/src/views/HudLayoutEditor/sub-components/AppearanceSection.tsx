/* @layer renderer-components @kind component */
import { Box, Toggle } from '@drizztdourden08/tessera/primitives';
import { DisabledReason } from './DisabledReason';
import { SlotChips } from './SlotChips';
import { StyleFields } from './StyleFields';
import { ValueField } from './ValueField';
import type { AppearanceSectionProps } from './AppearanceSection.type';
import { useT } from '@drizztdourden08/brock-react';

const AppearanceSection = (props: AppearanceSectionProps) => {
  const t = useT();
  const { node, onPatch, scope, insideRepeat } = props;
  const style = node.style ?? {};
  const derivedSlot = node.kind === 'element' && node.element.type === 'button'
    && node.element.bind.kind === 'slot' ? node.element.bind.index : null;

  return (
    <Box className="hud-inspect__group">
      <Toggle size="sm" checked={node.visible !== false} label={t('hud-editor:appearance-section.label.visible')} onChange={(visible) => onPatch({ visible: visible ? undefined : false })} />
      <ValueField label={t('hud-editor:appearance-section.label.opacity')} value={node.opacity ?? 1} onChange={(opacity) => onPatch({ opacity: opacity === 1 ? undefined : opacity })} scope={scope} insideRepeat={insideRepeat} min={0.2} max={1} step={0.05} />

      <StyleFields boxStyle={style} setStyle={(patch) => onPatch({ style: { ...style, ...patch } })} scope={scope} insideRepeat={insideRepeat} />

      {derivedSlot === null ? (
        <SlotChips label={t('hud-editor:appearance-section.label.dim-when-empty')} value={node.dimWhenEmpty} onChange={(dimWhenEmpty) => onPatch({ dimWhenEmpty })} hint={t('hud-editor:appearance-section.hint.dimmed-while-all-are-empty')} />
      ) : (
        <DisabledReason active reason={t('hud-editor:appearance-section.reason.derived-from-this-button-s')}>
          <SlotChips label={t('hud-editor:appearance-section.label.dim-when-empty')} value={[derivedSlot]} onChange={() => {}} readOnly />
        </DisabledReason>
      )}
    </Box>
  );
};

export { AppearanceSection };
