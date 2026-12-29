/* @layer renderer-hooks @kind logic */
import { createElement } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { SearchInput } from '@drizztdourden08/tessera/primitives';
import type { ToolGroup } from '@drizztdourden08/tessera/primitives';
import { EntryTabSwitch } from '../sub-components/EntryTabSwitch';
import { RegionSelect } from '../sub-components/RegionSelect';
import { ShowFilterSelect } from '../sub-components/ShowFilterSelect';
import type { FilterPartProps } from './list-tools.type';

const useListTools = (filter: FilterPartProps['filter']): ToolGroup[] => {
  const t = useT();
  const search = t('views-sprite-studio:filter.search');

  return [
    { id: 'kind', label: t('views-sprite-studio:filter.kind'), content: createElement(EntryTabSwitch, { filter }) },
    {
      id: 'search',
      label: search,
      content: createElement(SearchInput, {
        size: 'sm',
        value: filter.query,
        placeholder: t('views-sprite-studio:filter.searchHint'),
        'aria-label': search,
        onChange: filter.setQuery,
      }),
    },
    { id: 'region', label: t('views-sprite-studio:filter.region'), content: createElement(RegionSelect, { filter }) },
    { id: 'show', label: t('views-sprite-studio:filter.show'), content: createElement(ShowFilterSelect, { filter }) },
  ];
};

export { useListTools };
