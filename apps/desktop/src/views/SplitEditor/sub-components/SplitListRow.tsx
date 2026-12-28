/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Icon, IconButton, Text, TextInput, Toggle } from '@drizztdourden08/tessera/primitives';
import { listEdits, MANUAL_EVENT } from '@rotp/run-record';
import { eventLabel, splitLabel } from '@app/game/split-text';
import type { SplitListRowProps } from '../SplitEditor.type';

const SplitListRow = ({ split, editSplits }: SplitListRowProps) => {
  const t = useT();
  const { id, event } = split;
  const fallback = splitLabel({ id, event, name: null }, t);
  const when = event === MANUAL_EVENT ? t('widgets:timer.editor.manualHint') : eventLabel(event, t);
  const rename = (text: string) => editSplits((splits) => listEdits.change(splits, id, { name: text === '' ? null : text }));

  return (
    <Box as="li" className="split-editor__row" data-off={split.off === true ? 'yes' : 'no'}>
      <TextInput value={split.name ?? ''} placeholder={fallback} aria-label={t('widgets:timer.editor.name')} onChange={(e) => rename(e.target.value)} />
      <Text as="span" tone="faint">{when}</Text>
      <Toggle checked={split.off !== true} aria-label={t('widgets:timer.editor.on')} onChange={(on) => editSplits((splits) => listEdits.change(splits, id, { off: !on }))} />
      <Box className="split-editor__moves">
        <IconButton size="sm" variant="ghost" label={t('widgets:timer.editor.up')} onClick={() => editSplits((splits) => listEdits.move(splits, id, -1))}>
          <Icon name="arrow-up" />
        </IconButton>
        <IconButton size="sm" variant="ghost" label={t('widgets:timer.editor.down')} onClick={() => editSplits((splits) => listEdits.move(splits, id, 1))}>
          <Icon name="arrow-down" />
        </IconButton>
        <IconButton size="sm" variant="ghost" label={t('widgets:timer.editor.remove')} onClick={() => editSplits((splits) => listEdits.remove(splits, id))}>
          <Icon name="x" />
        </IconButton>
      </Box>
    </Box>
  );
};

export { SplitListRow };
