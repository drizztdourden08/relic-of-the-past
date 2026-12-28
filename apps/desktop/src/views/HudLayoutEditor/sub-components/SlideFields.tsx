/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { SCREEN_SIDES } from './EnterExitEditor.constants';
import { PickField } from './PickField';
import { ValueInput } from './ValueInput';
import type { SlideFieldsProps } from './EnterExitField.type';

const SlideFields = (props: SlideFieldsProps) => {
  const t = useT();
  const text = useText();
  const { value, onChange, scope, insideRepeat } = props;

  return (
    <>
      <PickField
        label={t('hud-editor:enter-exit.from')}
        value={value.from}
        standard="top"
        choices={SCREEN_SIDES.map((side) => ({ value: side.value, label: text(side.label) }))}
        onChange={(from) => onChange({ from: SCREEN_SIDES.find((side) => side.value === from)?.value })}
      />
      <ValueInput
        label={t('hud-editor:enter-exit.distance')}
        hint={t('hud-editor:enter-exit.distance.hint')}
        value={value.distance}
        onChange={(distance) => onChange({ distance })}
        onClear={() => onChange({ distance: undefined })}
        scope={scope}
        insideRepeat={insideRepeat}
        min={0}
        step={1}
      />
    </>
  );
};

export { SlideFields };
