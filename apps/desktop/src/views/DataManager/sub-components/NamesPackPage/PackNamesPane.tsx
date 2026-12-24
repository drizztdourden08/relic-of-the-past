/* @layer renderer-components @kind component */
import { Box, Button, Flex, SearchInput, Select, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { AddNameForm } from '@rotp/design/packs';
import { usePackFilter } from './behavior/usePackFilter';
import { usePackForms } from './behavior/usePackForms';
import type { PackNamesPaneProps } from './NamesPackPage.type';
import { LanguageMenu } from './sub-components/LanguageMenu';
import { PackIssues } from './sub-components/PackIssues';
import { PackTable } from './sub-components/PackTable';

const PackNamesPane = ({ pack, sets, cells, readOnly, onChange }: PackNamesPaneProps) => {
  const t = useT();
  const { rows, query, setQuery, category, setCategory, options, reset } = usePackFilter(pack);
  const { form, open, words, handlers } = usePackForms(pack, onChange, reset);

  return (
    <Box className="pack-names">
      <Flex gap="sm" align="center" wrap>
        <Box className="pack-names__search">
          <SearchInput value={query} placeholder={t('language-editor:names.search')} onChange={setQuery} />
        </Box>
        <Select options={options} value={category} aria-label={t('language-editor:names.categories')} onChange={setCategory} />
        {readOnly ? null : (
          <Flex gap="xs" className="pack-names__actions">
            <LanguageMenu pack={pack} sets={sets} onChange={onChange} onNew={() => open('language')} />
            <Button variant="primary" onClick={() => open('name')}>{t('language-editor:names.new')}</Button>
          </Flex>
        )}
      </Flex>
      {form === 'none' ? null : <AddNameForm key={form} words={words} {...handlers} />}
      {form === 'name' ? <Text variant="caption" tone="faint">{t('language-names:page.new-hint')}</Text> : null}
      {readOnly ? null : <Text variant="caption" tone="faint">{t('language-names:page.hint')}</Text>}
      {readOnly ? null : <Text variant="caption" tone="faint">{t('language-names:page.menu-hint')}</Text>}
      <PackTable pack={pack} rows={rows} sets={sets} cells={cells} readOnly={readOnly} onChange={onChange} />
      {cells.issues.length === 0 ? null : <PackIssues issues={cells.issues} />}
    </Box>
  );
};

export { PackNamesPane };
