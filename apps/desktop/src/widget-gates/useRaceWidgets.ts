/* @layer renderer-appshell @kind hook */
import { useMemo } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { WidgetDef } from '@drizztdourden08/brock-react';

const useRaceWidgets = (widgets: readonly WidgetDef[]): readonly WidgetDef[] => {
  const allowed = useProfilesStore((s) => s.active?.race?.widgets);
  return useMemo(
    () => (allowed === undefined ? widgets : widgets.map((def) => (def.devOnly === true && allowed.includes(def.id) ? { ...def, devOnly: false } : def))),
    [widgets, allowed],
  );
};

export { useRaceWidgets };
