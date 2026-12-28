/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Select } from '@drizztdourden08/tessera/primitives';
import type { FilterPartProps } from '../behavior/list-tools.type';
import { SHOW_FILTERS } from '../SpriteStudio.constants';

const ShowFilterSelect = ({ filter }: FilterPartProps) => {
  const t = useT();

  return (
    <Select
      size="sm"
      aria-label={t('views-sprite-studio:filter.show')}
      value={filter.show}
      options={SHOW_FILTERS.map((show) => ({ value: show, label: t(`views-sprite-studio:show.${show}`) }))}
      onChange={(show) => filter.setShow(SHOW_FILTERS.find((known) => known === show) ?? 'all')}
    />
  );
};

export { ShowFilterSelect };
