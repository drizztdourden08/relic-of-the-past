/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { FINISH_EVENT } from '@rotp/run-record';
import { splitLabel } from '@app/game/split-text';
import type { SplitListRowsProps } from '../SplitEditor.type';
import { SplitListRow } from './SplitListRow';

const SplitListRows = ({ splits, editSplits }: SplitListRowsProps) => {
  const t = useT();
  const rows = splits.filter((split) => split.event !== FINISH_EVENT);
  const last = splits.find((split) => split.event === FINISH_EVENT);

  return (
    <Box as="ol" className="split-editor__rows" aria-label={t('widgets:timer.splits')}>
      <Box as="li" className="split-editor__row split-editor__row--head">
        <Text as="span" variant="overline" tone="faint">{t('widgets:timer.editor.name')}</Text>
        <Text as="span" variant="overline" tone="faint">{t('widgets:timer.editor.when')}</Text>
        <Text as="span" variant="overline" tone="faint">{t('widgets:timer.editor.on')}</Text>
      </Box>
      {rows.map((split) => <SplitListRow key={split.id} split={split} editSplits={editSplits} />)}
      {last !== undefined && (
        <Box as="li" className="split-editor__row split-editor__row--fixed">
          <Text as="span">{splitLabel(last, t)}</Text>
          <Text as="span" tone="faint">{t('widgets:timer.editor.last')}</Text>
        </Box>
      )}
    </Box>
  );
};

export { SplitListRows };
