/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Flex, SearchInput, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { GROUP_KEYS, STORY_GROUPS } from '../StoryTab.constants';
import type { StoryToolbarProps } from '../StoryTab.type';

/** The search and the group filter of the event list. */
const StoryToolbar = ({ search, onSearch, group, onGroup }: StoryToolbarProps) => {
  const t = useT();
  const groups = useMemo(() => STORY_GROUPS.map((value) => ({ value, label: t(GROUP_KEYS[value]) })), [t]);

  return (
    <Flex gap="sm" align="center" wrap>
      <SearchInput
        value={search}
        placeholder={t('save-studio-story:search.placeholder')}
        aria-label={t('save-studio-story:search.placeholder')}
        onChange={onSearch}
      />
      <SegmentedControl size="sm" value={group} options={groups} onChange={onGroup} />
    </Flex>
  );
};

export { StoryToolbar };
