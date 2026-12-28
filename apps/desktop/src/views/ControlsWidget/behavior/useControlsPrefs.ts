/* @layer renderer-widgets @kind hook */
import { useCallback } from 'react';
import { useWidgetPref } from '@drizztdourden08/brock-react';
import { CONTROLS_WIDGET } from '@app/input-display';
import { DEFAULT_PREFS } from '../ControlsWidget.constants';
import type { ControlsPrefs, PrefSetter } from '../ControlsWidget.type';

const CHOICES = 'choices';

const useControlsPrefs = (): readonly [ControlsPrefs, PrefSetter] => {
  const [stored, setStored] = useWidgetPref<Partial<ControlsPrefs>>(CONTROLS_WIDGET, CHOICES, DEFAULT_PREFS);
  const setPref = useCallback<PrefSetter>((key, value) => setStored({ ...stored, [key]: value }), [setStored, stored]);
  return [{ ...DEFAULT_PREFS, ...stored }, setPref];
};

export { useControlsPrefs };
