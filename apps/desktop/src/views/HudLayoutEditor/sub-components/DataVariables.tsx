/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Box, SearchInput, Text } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { textsForPlace, useLayoutRefs, variablesForPlace } from '@app/hud-layout-editing/layout-refs';
import { matchesQuery } from '@app/hud-layout-editing/matches-query';
import { VariableLine } from './VariableLine';
import type { DataSectionProps } from './DataSection.type';

const DataVariables = (props: Pick<DataSectionProps, 'scope'>) => {
  const t = useT();
  const text = useText();
  const { scope } = props;
  const { place, choices } = useLayoutRefs();
  const [query, setQuery] = useState('');
  const matching = (rows: readonly { name: string; note: string }[]) =>
    rows.filter(({ name, note }) => matchesQuery(query, [name, note]));
  const rows = matching(variablesForPlace({ place, choices }).map(({ name, note }) => ({ name, note: text(note) })));
  const texts = matching(textsForPlace(place, true).map(({ name, note }) => ({ name: `{${name}}`, note: text(note) })));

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
      {texts.length > 0 && (
        <>
          <Text className="hud-editor__hint">{t('hud-editor:data-section.texts')}</Text>
          <Box className="hud-data-variables">
            {texts.map(({ name, note }) => <VariableLine key={name} name={name} note={note} />)}
          </Box>
        </>
      )}
    </Box>
  );
};

export { DataVariables };
