/* @layer renderer-components @kind component */
import { Box, NumberInput, SegmentedControl, Select, Text } from '@drizztdourden08/tessera/primitives';
import { EXTRA_ARMOR_STEP, FREE_SHAPE, MAIL_LABELS, MAX_EXTRA_ARMOR, PREVIEW_SHAPES } from '@app/hud-layout-editing/preview';
import { ControllerPicker } from './ControllerPicker';
import { GroundPicker } from './GroundPicker';
import { PreviewField } from './PreviewField';
import { PreviewValues } from './PreviewValues';
import type { PreviewBarProps } from './PreviewBar.type';
import { useT } from '@drizztdourden08/brock-react';

const PreviewBar = (props: PreviewBarProps) => {
  const t = useT();
  const { preview, ground, onGroundChange } = props;
  const shapes = [
    ...PREVIEW_SHAPES.map(({ id }) => ({ value: id, label: id })),
    { value: FREE_SHAPE, label: t('hud-editor:preview.shape.free') },
  ];
  const mails = MAIL_LABELS.map((key, tier) => ({ value: String(tier), label: t(key) }));

  return (
    <Box className="hud-preview-bar" role="group" aria-label={t('hud-editor:preview.aria')}>
      <PreviewField label={t('hud-editor:preview.shape')} hint={t('hud-editor:preview.shape.hint')}>
        <SegmentedControl size="sm" aria-label={t('hud-editor:preview.shape')} value={preview.shapeId} options={shapes} onChange={preview.setShape} />
        <Text className="hud-toolbar__target">{t('hud-editor:preview.size', { w: preview.view.w, h: preview.view.h })}</Text>
      </PreviewField>
      <PreviewField
        label={t('hud-editor:preview.state')}
        hint={preview.isLive ? t('hud-editor:stage.sample-live') : t('hud-editor:stage.sample')}
      >
        <Box className="hud-preview-bar__state">
          <Select
            size="sm"
            aria-label={t('hud-editor:preview.state')}
            value={preview.stateId}
            options={preview.states.map((state) => ({ value: state.id, label: t(state.label) }))}
            onChange={(id) => {
              const next = preview.states.find((state) => state.id === id);
              if (next) preview.setState(next.id);
            }}
          />
        </Box>
      </PreviewField>
      <PreviewField label={t('hud-editor:preview.controller')} hint={t('hud-editor:preview.controller.hint')}>
        <Box className="hud-preview-bar__state">
          <ControllerPicker value={preview.controller} onChange={preview.setController} />
        </Box>
      </PreviewField>
      <PreviewField label={t('hud-editor:preview.armor')} hint={t('hud-editor:preview.armor.hint')}>
        <Box className="hud-preview-bar__mail">
          <Select size="sm" aria-label={t('hud-editor:preview.armor')} value={String(preview.mail)} options={mails} onChange={(tier) => preview.setMail(Number(tier))} />
        </Box>
        <Box className="hud-preview-bar__extra">
          <NumberInput
            size="sm"
            aria-label={t('hud-editor:preview.extra-armor')}
            value={preview.extraArmorPct}
            min={0}
            max={MAX_EXTRA_ARMOR}
            step={EXTRA_ARMOR_STEP}
            onChange={(percent) => preview.setExtraArmorPct(Math.min(MAX_EXTRA_ARMOR, Math.max(0, percent || 0)))}
          />
        </Box>
      </PreviewField>
      <PreviewValues values={preview.values} setValues={preview.setValues} />
      <GroundPicker value={ground} onChange={onGroundChange} />
    </Box>
  );
};

export { PreviewBar };
