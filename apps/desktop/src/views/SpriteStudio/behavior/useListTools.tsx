/* @layer renderer-hooks @kind logic */
import { useT } from '@drizztdourden08/brock-react';
import { SearchInput, SegmentedControl, Select } from '@drizztdourden08/tessera/primitives';
import { ANY_REGION, ENTRY_TABS, SHOW_FILTERS } from '../SpriteStudio.constants';
import type { useTargetFilter } from './useTargetFilter';

const useListTools = (filter: ReturnType<typeof useTargetFilter>) => {
  const t = useT();
  const search = t('views-sprite-studio:filter.search');

  return [
    {
      id: 'kind',
      label: t('views-sprite-studio:filter.kind'),
      content: (
        <SegmentedControl
          size="sm"
          aria-label={t('views-sprite-studio:filter.kind')}
          value={filter.tab}
          options={ENTRY_TABS.map((tab) => ({ value: tab, label: t(`views-sprite-studio:tab.${tab}`) }))}
          onChange={filter.setTab}
        />
      ),
    },
    {
      id: 'search',
      label: search,
      content: (
        <SearchInput
          size="sm"
          value={filter.query}
          placeholder={t('views-sprite-studio:filter.searchHint')}
          aria-label={search}
          onChange={filter.setQuery}
        />
      ),
    },
    {
      id: 'region',
      label: t('views-sprite-studio:filter.region'),
      content: (
        <Select
          size="sm"
          aria-label={t('views-sprite-studio:filter.region')}
          value={filter.region}
          options={[
            { value: ANY_REGION, label: t('views-sprite-studio:filter.anyRegion') },
            ...filter.regions.map(({ id, name }) => ({ value: id, label: name })),
          ]}
          onChange={filter.setRegion}
        />
      ),
    },
    {
      id: 'show',
      label: t('views-sprite-studio:filter.show'),
      content: (
        <Select
          size="sm"
          aria-label={t('views-sprite-studio:filter.show')}
          value={filter.show}
          options={SHOW_FILTERS.map((show) => ({ value: show, label: t(`views-sprite-studio:show.${show}`) }))}
          onChange={(show) => filter.setShow(SHOW_FILTERS.find((known) => known === show) ?? 'all')}
        />
      ),
    },
  ];
};

export { useListTools };
