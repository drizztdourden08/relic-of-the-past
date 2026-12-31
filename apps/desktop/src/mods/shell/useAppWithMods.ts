/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { useModsStore } from '@app/stores/mods-store';
import type { AppParts } from './app-with-mods.type';
import { moduleOfMods } from './module-of-mods';
import { useModRows } from './useModRows';
import { widgetsOfRows } from './widgets-of-rows';
import { withModSettings } from './with-mod-settings';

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
