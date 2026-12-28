/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { HUD_TABLES } from '@rotp/hud';
import { MoveButtons } from '../../MoveButtons';
import { SubsectionGroup } from '../../SubsectionGroup';
import { useEntrySummary } from '../behavior/useEntrySummary';
import type { EntryRowProps } from './EntryRow.type';

const EntryRow = (props: EntryRowProps) => {
  const t = useT();
  const summaryOf = useEntrySummary();
  const { table, entry, index, count, onChange, onMove, onRemove, scope, insideRepeat, Fields } = props;
  const [open, setOpen] = useState(false);

  return (
    <Box className="hud-case-list__row">
      <SubsectionGroup
        title={String(index + 1)}
        summary={summaryOf(table, entry) || t('hud-editor:entries.blank')}
        open={open}
        onToggle={() => setOpen(!open)}
      >
        <Fields fields={HUD_TABLES[table]} value={entry} onPatch={onChange} scope={scope} insideRepeat={insideRepeat} />
      </SubsectionGroup>
      <MoveButtons index={index} count={count} onMove={onMove} onRemove={onRemove} />
    </Box>
  );
};

export { EntryRow };
