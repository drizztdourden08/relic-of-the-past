/* @layer renderer-app @kind component */
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';

const StreamerModeRow = (props: ControlContext) => {
  const { settings, onChange, disabled } = props;

  if (settings.vanillaSafe) return null;

  return (
    <KeyedControlRow
      settingKey="hudStreamerMode"
      input={{ kind: 'toggle', value: settings.hudStreamerMode, onChange: (hudStreamerMode) => onChange({ hudStreamerMode }) }}
      disabled={disabled}
    />
  );
};

export { StreamerModeRow };
