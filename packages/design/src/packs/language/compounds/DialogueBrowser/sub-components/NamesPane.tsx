/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { Box, SearchInput } from '@drizztdourden08/tessera/primitives';
import { NamesList, filterNameRows, nameRowsOf } from '../../names';
import { countVariableUses } from '../../../behavior/entry-selectors/index';
import { NAME_FILTER, NAME_WORDS, NO_PROBLEMS } from '../DialogueBrowser.constants';
import type { NamesPaneProps } from '../DialogueBrowser.type';

const NamesPane = (props: NamesPaneProps) => {
  const { dialogue, names } = props;
  const [query, setQuery] = useState('');
  const used = useMemo(() => countVariableUses(dialogue), [dialogue]);
  const all = useMemo(
    () => nameRowsOf({ index: names.index, rules: names.rules, used, problems: NO_PROBLEMS, found: null }),
    [names, used],
  );
  const rows = useMemo(() => filterNameRows(all, { ...NAME_FILTER, query }), [all, query]);

  return (
    <Box className="dialogue-browser__list">
      <SearchInput value={query} onChange={setQuery} placeholder="Search the names..." />
      <Box className="dialogue-browser__scroll">
        <NamesList rows={rows} words={NAME_WORDS} />
      </Box>
    </Box>
  );
};

export { NamesPane };
