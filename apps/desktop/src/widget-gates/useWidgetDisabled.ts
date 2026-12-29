/* @layer renderer-appshell @kind hook */
import { useCallback } from 'react';
import { useProfilesStore, useSettings, useText } from '@drizztdourden08/brock-react';
import type { WidgetDisabledHook } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { raceWidgetLock } from './race-widget-lock';
import { resolveWidgetDisabledState } from './resolve-widget-disabled-state';
import { WIDGET_GATES } from './widget-gates.constants';

const useWidgetDisabled: WidgetDisabledHook = () => {
  const { settings } = useSettings<AppSettings>();
  const race = useProfilesStore((s) => s.active?.race);
  const text = useText();
  return useCallback((id: string) => {
    const locked = raceWidgetLock(id, race, text);
    if (locked !== null) return locked;
    const gate = WIDGET_GATES[id];
    return gate ? resolveWidgetDisabledState(gate, settings, text) : null;
  }, [settings, race, text]);
};

export { useWidgetDisabled };
