/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Flex, SearchInput, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { FLAG_MODES, FLAG_SOURCES, MODE_KEY, SOURCE_KEY } from '../FlagsTab.constants';
import type { FlagsToolbarProps } from '../FlagsTab.type';

/** The controls over the lists: which list, the search, and which lines are shown. */
const FlagsToolbar = ({ source, text, mode, onSource, onText, onMode }: FlagsToolbarProps) => {
  const t = useT();
  const sources = useMemo(() => FLAG_SOURCES.map((value) => ({ value, label: t(SOURCE_KEY[value]) })), [t]);
  const modes = useMemo(() => FLAG_MODES.map((value) => ({ value, label: t(MODE_KEY[value]) })), [t]);

  return (
    <Flex gap="sm" align="center" wrap>
      <SegmentedControl size="sm" label={t('save-studio-flags:source.label')} value={source} options={sources} onChange={onSource} />
      <Box className="save-studio__flags-search">
        <SearchInput
          value={text}
          onChange={onText}
          placeholder={t('save-studio-flags:search.placeholder')}
          aria-label={t('save-studio-flags:search.label')}
        />
      </Box>
      <SegmentedControl size="sm" label={t('save-studio-flags:mode.label')} value={mode} options={modes} onChange={onMode} />
    </Flex>
  );
};

export { FlagsToolbar };
