/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Flex, SearchInput, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { MODE_KEY, RAW_MODES, RAW_VIEWS, VIEW_KEY } from '../RawTab.constants';
import type { RawToolbarProps } from '../RawTab.type';

/** The controls over the catalogue: the filter, the hex or table view, and which rows are shown. */
const RawToolbar = ({ text, mode, view, onText, onMode, onView }: RawToolbarProps) => {
  const t = useT();
  const views = useMemo(() => RAW_VIEWS.map((value) => ({ value, label: t(VIEW_KEY[value]) })), [t]);
  const modes = useMemo(() => RAW_MODES.map((value) => ({ value, label: t(MODE_KEY[value]) })), [t]);

  return (
    <Flex gap="sm" align="center" wrap>
      <Box className="save-studio__raw-filter">
        <SearchInput
          value={text}
          onChange={onText}
          placeholder={t('save-studio-raw:filter.placeholder')}
          aria-label={t('save-studio-raw:filter.label')}
        />
      </Box>
      <SegmentedControl size="sm" label={t('save-studio-raw:view.label')} value={view} options={views} onChange={onView} />
      <SegmentedControl size="sm" label={t('save-studio-raw:mode.label')} value={mode} options={modes} onChange={onMode} />
    </Flex>
  );
};

export { RawToolbar };
