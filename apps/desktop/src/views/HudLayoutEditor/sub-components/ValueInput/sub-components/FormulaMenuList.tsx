/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Box, Pressable, SearchInput, Text } from '@drizztdourden08/tessera/primitives';
import { VariableLine } from '../../VariableLine';
import { formulaSections } from '../behavior/formula-sections';
import type { FormulaMenuListProps } from './FormulaMenu.type';
import { useT, useText } from '@drizztdourden08/brock-react';

const FormulaMenuList = (props: FormulaMenuListProps) => {
  const t = useT();
  const text = useText();
  const { filter, role, insideRepeat, extraNames, scope, onInsert } = props;
  const [search, setSearch] = useState<string | null>(null);
  const query = search ?? filter;
  const sections = formulaSections({ role, insideRepeat, extraNames, scope, query, text });

  return (
    <>
      <Box className="hud-formula-menu__filter">
        <SearchInput
          size="sm"
          value={query}
          onChange={setSearch}
          placeholder={t('hud-editor:formula-menu.search')}
          aria-label={t('hud-editor:formula-menu.search')}
        />
      </Box>
      {sections.map((section) => (
        <Box key={section.title} className="hud-formula-menu__group">
          <Text className="hud-formula-menu__head">{section.title}</Text>
          {section.rows.map((row) => (
            <Pressable
              key={row.snippet}
              disabled={row.isUnavailable}
              className={`hud-formula-menu__row${row.isUnavailable ? ' is-unavailable' : ''}`}
              onClick={() => onInsert(row.snippet, row.select)}
            >
              <VariableLine name={row.name} note={row.note} reading={row.reading} />
            </Pressable>
          ))}
        </Box>
      ))}
      {sections.length === 0 && (
        <Text className="hud-formula-menu__head">{t('hud-editor:formula-menu.empty', { filter: query })}</Text>
      )}
    </>
  );
};

export { FormulaMenuList };
