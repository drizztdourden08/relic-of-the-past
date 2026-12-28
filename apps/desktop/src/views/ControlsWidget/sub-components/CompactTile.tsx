/* @layer renderer-widgets @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { CompactTileProps } from '../ControlsWidget.type';

const CompactTile = ({ name, held, shown, wide = false, children }: CompactTileProps) => {
  if (!held && shown === 'pressed') return null;
  return <Box as="li" className="compact-input__tile" data-held={held || undefined} data-wide={wide || undefined} aria-label={name}>{children}</Box>;
};

export { CompactTile };
