/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Field, Select, TextInput } from '@drizztdourden08/tessera/primitives';
import { activeListOf, DEFAULT_LIST_ID, listSetEdits } from '@rotp/run-record';
import { listLabel, listOptions } from '../SplitEditor.constants';
import type { SplitListBarProps } from '../SplitEditor.type';

const SplitListBar = ({ draft, edit }: SplitListBarProps) => {
  const t = useT();
  const active = activeListOf(draft);
  const label = listLabel(active, t);
  const fixed = active.id === DEFAULT_LIST_ID;

  return (
    <Box className="split-editor__bar">
      <Field label={t('widgets:timer.editor.list')}>
        <Select value={active.id} options={listOptions(draft.lists, t)} onChange={(id) => edit((kept) => listSetEdits.select(kept, id))} />
      </Field>
      <Field label={t('widgets:timer.editor.listName')}>
        <TextInput
          value={active.name}
          placeholder={label}
          disabled={fixed}
          onChange={(event) => edit((kept) => listSetEdits.update(kept, { name: event.target.value }))}
        />
      </Field>
      <Button variant="secondary" onClick={() => edit((kept) => listSetEdits.create(kept, t('widgets:timer.editor.newName', { n: kept.lists.length })))}>
        {t('widgets:timer.editor.newList')}
      </Button>
      <Button variant="secondary" onClick={() => edit((kept) => listSetEdits.copy(kept, t('widgets:timer.editor.copyName', { name: label })))}>
        {t('widgets:timer.editor.copy')}
      </Button>
      <Button variant="danger" disabled={fixed} onClick={() => edit(listSetEdits.drop)}>{t('widgets:timer.editor.delete')}</Button>
    </Box>
  );
};

export { SplitListBar };
