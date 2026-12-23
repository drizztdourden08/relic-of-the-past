/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { StudioTabProps } from '../../behavior/studio-tab.type';
import { currentKey } from './behavior/current-key';
import { useRawTab } from './behavior/useRawTab';
import { ByteInspector } from './sub-components/ByteInspector';
import { RawHex } from './sub-components/RawHex';
import { RawTable } from './sub-components/RawTable';
import { RawToolbar } from './sub-components/RawToolbar';
import './RawTab.css';

/** The Raw tab of a save file: every byte as a hex grid or a table of fields, with the selected byte taken apart beside it. */
const RawTab = ({ block, base, readOnly, warnings, change, focus, onGoTo, tabOf }: StudioTabProps) => {
  const raw = useRawTab({ block, base, readOnly, warnings, focus, change });
  const { pick, filter, view, visible, kept, marked } = raw;
  const selected = pick?.offset ?? null;

  return (
    <Box className="save-studio__raw">
      <RawToolbar {...filter} view={view} onText={raw.setText} onMode={raw.setMode} onView={raw.setView} />
      <Box className="save-studio__raw-body">
        <Box className="save-studio__raw-main">
          {view === 'hex' && (
            <RawHex
              block={block}
              base={base}
              readOnly={readOnly}
              kept={kept}
              marked={marked}
              selected={selected}
              onSelect={raw.select}
              onEdit={raw.edit}
            />
          )}
          {view === 'table' && (
            <RawTable
              entries={visible}
              block={block}
              base={base}
              marked={marked}
              current={currentKey(visible, pick)}
              onPick={raw.pickEntry}
            />
          )}
        </Box>
        <ByteInspector offset={selected} block={block} readOnly={readOnly} change={change} onGoTo={onGoTo} tabOf={tabOf} />
      </Box>
    </Box>
  );
};

export { RawTab };
