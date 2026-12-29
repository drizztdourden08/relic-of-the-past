/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Select } from '@drizztdourden08/tessera/primitives';
import type { FilterPartProps } from '../behavior/list-tools.type';
import { ANY_REGION } from '../SpriteStudio.constants';

const RegionSelect = ({ filter }: FilterPartProps) => {
  const t = useT();

  return (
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
  );
};

export { RegionSelect };
