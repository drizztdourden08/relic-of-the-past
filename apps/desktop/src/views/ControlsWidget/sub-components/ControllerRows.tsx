/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ControlMenuRow } from '@drizztdourden08/tessera/composites';
import { SegmentedControl, Toggle } from '@drizztdourden08/tessera/primitives';
import type { KeyboardShown, ViewRowsProps } from '../ControlsWidget.type';
import { keyboardOptions } from './ControlsWidgetSettings.constants';

const ControllerRows = ({ prefs, setPref }: ViewRowsProps) => {
  const t = useT();
  const names = t('widgets:controls.names.label');
  const keys = t('widgets:controls.keys.label');

  return (
    <>
      <ControlMenuRow label={names} hint={{ label: names, description: t('widgets:controls.names.description') }}>
        <Toggle checked={prefs.names} onChange={(on) => setPref('names', on)} />
      </ControlMenuRow>
      <ControlMenuRow label={keys} hint={{ label: keys, description: t('widgets:controls.keys.description') }}>
        <SegmentedControl<KeyboardShown> value={prefs.keyboard} options={keyboardOptions(t)} onChange={(keyboard) => setPref('keyboard', keyboard)} />
      </ControlMenuRow>
    </>
  );
};

export { ControllerRows };
