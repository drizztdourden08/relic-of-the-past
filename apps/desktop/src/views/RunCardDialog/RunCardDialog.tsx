/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { RunCard, SplitRows } from '@rotp/design';
import { useRunCardDialog } from './behavior/useRunCardDialog';
import type { RunCardDialogProps } from './RunCardDialog.type';
import { RunCardActions } from './sub-components/RunCardActions';
import './RunCardDialog.css';

const RunCardDialog = ({ open, onClose, run, seed }: RunCardDialogProps) => {
  const t = useT();
  const state = useRunCardDialog(run, seed);
  const { card, face, lines, showSplits, notice } = state;
  if (card === null) return null;

  return (
    <DialogShell open={open} onClose={onClose} title={card.heading} size="md" actions={<RunCardActions state={state} canSave={run !== null} />}>
      <Box className="run-card-dialog">
        <RunCard card={card} />
        {showSplits && face === 'run' && <SplitRows rows={lines} label={t('widgets:timer.splits')} />}
        {notice !== 'none' && (
          <Text as="p" role="status" variant="caption" tone="faint">
            {notice === 'copied' ? t('widgets:timer.card.copied') : t('widgets:timer.card.copyFailed')}
          </Text>
        )}
      </Box>
    </DialogShell>
  );
};

export { RunCardDialog };
