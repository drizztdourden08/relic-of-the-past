/* @layer renderer-components @kind component */
import { Box, Button, Checkbox, Flex, SearchInput, Select } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { useNameFilterOptions } from './useNameFilterOptions';
import type { NamesToolbarProps } from './names-pane.type';

const NamesToolbar = (props: NamesToolbarProps) => {
  const { list, readOnly, onNew, onConvert } = props;
  const t = useT();
  const { options, toggles } = useNameFilterOptions(list);

  return (
    <Flex gap="sm" align="center" wrap>
      <Box className="names-pane__search">
        <SearchInput value={list.query} placeholder={t('language-editor:names.search')} onChange={list.setQuery} />
      </Box>
      <Select
        options={options}
        value={list.category}
        aria-label={t('language-editor:names.categories')}
        onChange={list.setCategory}
      />
      <Box role="group" aria-label={t('language-editor:names.show')} className="names-pane__toggles">
        {toggles.map((toggle) => (
          <Checkbox
            key={toggle.id}
            checked={toggle.checked}
            label={toggle.label}
            onChange={(checked) => list.toggle(toggle.id, checked)}
          />
        ))}
      </Box>
      {readOnly ? null : (
        <Flex gap="xs" className="names-pane__actions">
          <Button variant="secondary" onClick={onConvert}>{t('language-editor:names.convert')}</Button>
          <Button variant="primary" onClick={onNew}>{t('language-editor:names.new')}</Button>
        </Flex>
      )}
    </Flex>
  );
};

export { NamesToolbar };
