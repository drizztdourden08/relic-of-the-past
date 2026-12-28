/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ControlMenuRow } from '@drizztdourden08/tessera/composites';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import type { CompactLine, CompactShown, ViewRowsProps } from '../ControlsWidget.type';
import { lineOptions, shownOptions } from './ControlsWidgetSettings.constants';

const CompactRows = ({ prefs, setPref }: ViewRowsProps) => {
  const t = useT();
  const shown = t('widgets:controls.shown.label');

  return (
    <>
      <ControlMenuRow label={shown} hint={{ label: shown, description: t('widgets:controls.shown.description') }}>
        <SegmentedControl<CompactShown> value={prefs.shown} options={shownOptions(t)} onChange={(next) => setPref('shown', next)} />
      </ControlMenuRow>
      <ControlMenuRow label={t('widgets:controls.line.label')}>
        <SegmentedControl<CompactLine> value={prefs.line} options={lineOptions(t)} onChange={(line) => setPref('line', line)} />
      </ControlMenuRow>
    </>
  );
};

export { CompactRows };
