/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import type { RendererModule, ScreenTree, WidgetDef } from '@drizztdourden08/brock-react';
import { useModsStore } from '@app/stores/mods-store';
import { moduleOfMods } from './module-of-mods';
import { useModRows } from './useModRows';
import { widgetsOfRows } from './widgets-of-rows';
import { withModSettings } from './with-mod-settings';

interface AppParts {
  modules: RendererModule[];
  screenTree: ScreenTree;
  widgets: readonly WidgetDef[];
}

const useAppWithMods = ({ modules, screenTree, widgets }: AppParts): AppParts => {
  const rows = useModRows();
  const language = useModsStore((state) => state.language);
  return useMemo(() => ({
    modules: [...modules, moduleOfMods(rows, language)],
    screenTree: withModSettings(screenTree, rows, language),
    widgets: [...widgets, ...widgetsOfRows(rows, language)],
  }), [modules, screenTree, widgets, rows, language]);
};

export { useAppWithMods };
