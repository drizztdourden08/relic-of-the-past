/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Field, Select } from '@drizztdourden08/tessera/primitives';
import { listEdits } from '@rotp/run-record';
import { eventGroups } from '../SplitEditor.constants';
import type { SplitEventPickerProps } from '../SplitEditor.type';

const SplitEventPicker = ({ editSplits }: SplitEventPickerProps) => {
  const t = useT();
  const [picked, setPicked] = useState('');
  const groups = useMemo(() => eventGroups(t), [t]);

  const handleAdd = () => {
    if (picked !== '') editSplits((splits) => listEdits.add(splits, picked));
  };

  return (
    <Box className="split-editor__picker">
      <Field label={t('widgets:timer.editor.search')}>
        <Select value={picked} groups={groups} searchable placeholder={t('widgets:timer.editor.search')} onChange={setPicked} />
      </Field>
      <Button variant="secondary" disabled={picked === ''} onClick={handleAdd}>{t('widgets:timer.editor.add')}</Button>
    </Box>
  );
};

export { SplitEventPicker };
