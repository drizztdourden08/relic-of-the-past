/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Select } from '@drizztdourden08/tessera/primitives';
import { HUD_CONTROLLER_KINDS } from '@rotp/hud';
import { OWN_CONTROLLER, PAD_LABELS } from '@app/hud-layout-editing/sample-pads';
import type { ControllerPickerProps } from './ControllerPicker.type';

const ControllerPicker = (props: ControllerPickerProps) => {
  const { value, onChange } = props;
  const t = useT();
  const options = [
    { value: OWN_CONTROLLER, label: t('hud-editor:controller.own') },
    ...HUD_CONTROLLER_KINDS.map((kind) => ({ value: kind, label: t(PAD_LABELS[kind]) })),
  ];

  return (
    <Select
      size="sm"
      aria-label={t('hud-editor:preview.controller')}
      value={value}
      options={options}
      onChange={(id) => onChange(HUD_CONTROLLER_KINDS.find((kind) => kind === id) ?? OWN_CONTROLLER)}
    />
  );
};

export { ControllerPicker };
