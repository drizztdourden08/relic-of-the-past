/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl } from '@drizztdourden08/tessera/primitives';
import type { FilterPartProps } from '../behavior/list-tools.type';
import { ENTRY_TABS } from '../SpriteStudio.constants';

const EntryTabSwitch = ({ filter }: FilterPartProps) => {
  const t = useT();

  return (
    <SegmentedControl
      size="sm"
      aria-label={t('views-sprite-studio:filter.kind')}
      value={filter.tab}
      options={ENTRY_TABS.map((tab) => ({ value: tab, label: t(`views-sprite-studio:tab.${tab}`) }))}
      onChange={filter.setTab}
    />
  );
};

export { EntryTabSwitch };
