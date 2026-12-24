/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { HUD_FRAMES } from '@rotp/hud';
import { useT, useText } from '@drizztdourden08/brock-react';
import { withoutUnset } from '@app/hud-layout-editing/field-values';
import { ChoiceSlot } from './ChoiceSlot';
import { SubsectionGroup } from './SubsectionGroup';
import { ValueInput } from './ValueInput';
import type { StyleGroupProps } from './StyleGroup.type';

const FrameGroup = (props: StyleGroupProps) => {
  const t = useT();
  const text = useText();
  const { style, setStyle, open, onToggle, onEnable, scope, insideRepeat } = props;
  const { frame } = style;
  const options = HUD_FRAMES.map((choice) => ({ value: choice.value, label: text(choice.label) }));
  const art = options.find((option) => option.value === frame?.art);
  const setArt = (next: string): void => {
    const picked = HUD_FRAMES.find(({ value }) => value === next);
    if (picked) setStyle({ frame: { ...frame, art: picked.value } });
  };

  return (
    <SubsectionGroup
      title={t('hud:schema.frame.art')}
      summary={art?.label ?? frame?.art ?? t('hud-editing:summary.off')}
      open={open}
      onToggle={onToggle}
      enabled={frame !== undefined}
      onEnabledChange={(on) => onEnable(on, { frame: on ? { art: 'green' } : undefined })}
    >
      {frame && (
        <>
          <ChoiceSlot
            label={t('hud-editor:frame.color')} value={frame.art} choices={options.map(({ value }) => value)}
            onChange={setArt}
          >
            <Field size="sm" label={t('hud-editor:frame.color')} hint={t('hud:schema.frame.art.note')}>
              <Select size="sm" value={frame.art} options={options} onChange={setArt} />
            </Field>
          </ChoiceSlot>
          <ValueInput
            label={t('hud:schema.frame.size')}
            value={frame.size}
            onChange={(size) => setStyle({ frame: { ...frame, size } })}
            onClear={() => setStyle({ frame: withoutUnset({ ...frame, size: undefined }) })}
            scope={scope}
            insideRepeat={insideRepeat}
            min={0}
          />
        </>
      )}
    </SubsectionGroup>
  );
};

export { FrameGroup };
