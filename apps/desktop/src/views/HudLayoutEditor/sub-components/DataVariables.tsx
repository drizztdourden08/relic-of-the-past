/* @layer renderer-components @kind component */
import { useState } from 'react';
import { HUD_VARIABLES } from '@rotp/hud';
import { Box, SearchInput, Text } from '@drizztdourden08/tessera/primitives';
import { matchesQuery } from '@app/hud-layout-editing/matches-query';
import { VariableLine } from './VariableLine';
import type { DataSectionProps } from './DataSection.type';
import { useT, useText } from '@drizztdourden08/brock-react';

const DataVariables = (props: Pick<DataSectionProps, 'scope'>) => {
  const t = useT();
  const text = useText();
  const { scope } = props;
  const [query, setQuery] = useState('');
  const rows = HUD_VARIABLES
    .map(({ name, note }) => ({ name, note: text(note) }))
    .filter(({ name, note }) => matchesQuery(query, [name, note]));

  return (
    <Box className="hud-inspect__group">
      <Text className="hud-editor__hint">{t('hud-editor:data-section.text.variables')}</Text>
      <SearchInput
        size="sm"
        value={query}
        onChange={setQuery}
        placeholder={t('hud-editor:formula-menu.search')}
        aria-label={t('hud-editor:formula-menu.search')}
      />
      <Box className="hud-data-variables">
        {rows.map(({ name, note }) => <VariableLine key={name} name={name} note={note} reading={scope[name]} />)}
      </Box>
    </Box>
  );
};

export { DataVariables };
