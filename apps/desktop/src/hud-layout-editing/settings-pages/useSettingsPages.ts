/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { searchIndex } from '../../../.brock/search';
import { SETTINGS_ROUTES } from './settings-pages.constants';
import type { SettingsPage } from './settings-pages.type';

const useSettingsPages = (): readonly SettingsPage[] => {
  const text = useText();
  return useMemo(() => searchIndex.flatMap(({ kind, label, target }) =>
    (kind === 'page' && target?.route.startsWith(SETTINGS_ROUTES)
      ? [{ value: target.route, label: text(label) }]
      : [])), [text]);
};

export { useSettingsPages };
