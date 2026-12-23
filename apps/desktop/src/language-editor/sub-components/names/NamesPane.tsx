/* @layer renderer-components @kind component */
import { useCallback, useMemo, useState } from 'react';
import { Box, Button, Flex } from '@drizztdourden08/tessera/primitives';
import { NameCategoryNav, NamesList } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { ALL_CATEGORIES, CATEGORIES, useNamesWords } from '../../behavior/names';
import { ChangeNotice } from './ChangeNotice';
import { NameEditorPane } from './NameEditorPane';
import { NewNameForm } from './NewNameForm';
import type { NamesPaneProps } from './names-pane.type';
import './NamesPane.css';

const NamesPane = (props: NamesPaneProps) => {
  const { view, readOnly, terms, metrics, sheet } = props;
  const { list, name, preview, uses, conversion, snapshot } = view;
  const t = useT();
  const words = useNamesWords();
  const [creating, setCreating] = useState(false);

  const options = useMemo(() => [
    { id: ALL_CATEGORIES, label: t('language-editor:names.all'), count: list.counts[ALL_CATEGORIES] ?? 0 },
    ...CATEGORIES.map((id) => ({ id, label: words.list.categories[id], count: list.counts[id] ?? 0 })),
  ], [t, words, list.counts]);
  const toggles = useMemo(() => [
    { id: 'changed', label: t('language-editor:names.toggle.changed'), checked: list.toggles.changed },
    { id: 'problem', label: t('language-editor:names.toggle.problem'), checked: list.toggles.problem },
    { id: 'unused', label: t('language-editor:names.toggle.unused'), checked: list.toggles.unused },
  ], [t, list.toggles]);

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
              <NewNameForm keyState={list.keyState} onCreate={handleCreate} onCancel={stopCreating} />
            ) : null}
            <NamesList rows={list.rows} words={words.list} selectedKey={list.selectedKey} onSelect={list.select} />
          </>
        )}
      </Box>
    </Box>
  );
};

export { NamesPane };
