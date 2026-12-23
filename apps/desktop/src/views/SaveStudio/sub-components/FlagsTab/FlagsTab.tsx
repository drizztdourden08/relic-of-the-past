/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { StudioTabProps } from '../../behavior/studio-tab.type';
import { useFlagsTab } from './behavior/useFlagsTab';
import { FlagsDetail } from './sub-components/FlagsDetail';
import { FlagsList } from './sub-components/FlagsList';
import { FlagsToolbar } from './sub-components/FlagsToolbar';
import './FlagsTab.css';

/** The Flags tab of a save file: the room words, the overworld bytes and the event ledger by id, with the picked line bit by bit. */
const FlagsTab = ({ block, base, readOnly, change, focus }: StudioTabProps) => {
  const flags = useFlagsTab({ block, base, readOnly, focus, change });
  const { filter, visible, current } = flags;

  return (
    <Box className="save-studio__flags">
      <FlagsToolbar {...filter} onSource={flags.setSource} onText={flags.setText} onMode={flags.setMode} />
      <Box className="save-studio__flags-body">
        <FlagsList rows={visible} block={block} base={base} current={current?.key ?? null} onPick={flags.pick} />
        <FlagsDetail row={current} block={block} base={base} readOnly={readOnly} onToggle={flags.toggle} onFill={flags.fill} onReset={flags.reset} />
      </Box>
    </Box>
  );
};

export { FlagsTab };
