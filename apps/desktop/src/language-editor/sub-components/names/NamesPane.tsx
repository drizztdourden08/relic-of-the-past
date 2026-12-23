/* @layer renderer-components @kind component */
import { useCallback, useState } from 'react';
import { Box, Button, Flex } from '@drizztdourden08/tessera/primitives';
import { NameCategoryNav, NamesList } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { useNamesWords } from '../../behavior/names';
import { AddNameForm } from './AddNameForm';
import { ChangeNotice } from './ChangeNotice';
import { NameEditorPane } from './NameEditorPane';
import { useNameFilterOptions } from './useNameFilterOptions';
import type { NamesPaneProps } from './names-pane.type';
import './NamesPane.css';

const NamesPane = (props: NamesPaneProps) => {
  const { view, readOnly, terms, metrics, sheet } = props;
  const { list, name, preview, uses, found, conversion, snapshot } = view;
  const t = useT();
  const words = useNamesWords();
  const [creating, setCreating] = useState(false);

  const { options, toggles } = useNameFilterOptions(list);

  const startCreating = useCallback(() => setCreating(true), []);
  const stopCreating = useCallback(() => setCreating(false), []);
  const { create } = list;
  const handleCreate = useCallback((key: string, text: string) => {
    create(key, text);
    setCreating(false);
  }, [create]);

  return (
    <Box className="names-pane">
      <NameCategoryNav
        query={list.query}
        options={options}
        active={list.category}
        toggles={toggles}
        words={words.nav}
        onQueryChange={list.setQuery}
        onPick={list.setCategory}
        onToggle={list.toggle}
      />
      <Box className="names-pane__main">
        <ChangeNotice snapshot={snapshot} outcome={conversion.outcome} />
        {list.selectedKey !== null ? (
          <NameEditorPane
            name={name}
            preview={preview}
            uses={uses}
            found={found}
            terms={terms}
            metrics={metrics}
            sheet={sheet}
            readOnly={readOnly}
            onBack={list.back}
          />
        ) : (
          <>
            {readOnly ? null : (
              <Flex gap="sm" wrap>
                <Button variant="primary" size="sm" onClick={startCreating}>{t('language-editor:names.new')}</Button>
                <Button variant="secondary" size="sm" onClick={conversion.start}>
                  {t('language-editor:names.convert')}
                </Button>
              </Flex>
            )}
            {creating ? (
              <AddNameForm keyState={list.keyState} onCreate={handleCreate} onCancel={stopCreating} />
            ) : null}
            <NamesList rows={list.rows} words={words.list} selectedKey={list.selectedKey} onSelect={list.select} />
          </>
        )}
      </Box>
    </Box>
  );
};

export { NamesPane };
