/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { useModsStore } from '@app/stores/mods-store';
import type { AppParts } from './app-with-mods.type';
import { modulesOfRows } from './modules-of-rows';
import { useModRows } from './useModRows';
import { withModSettings } from './with-mod-settings';

const useAppWithMods = ({ modules, screenTree, widgets }: AppParts): AppParts => {
  const rows = useModRows();
  const language = useModsStore((state) => state.language);
  return useMemo(() => ({
    modules: [...modules, ...modulesOfRows(rows, language)],
    screenTree: withModSettings(screenTree, rows, language),
    widgets: [...widgets, ...rows.flatMap((row) => (row.kind === 'widget' ? [row.widget] : []))],
  }), [modules, screenTree, widgets, rows, language]);
};

export { useAppWithMods };
