/* @layer renderer-components @kind logic */
import type { ManualSavePlace } from '@app/game/save-studio-build';
import type { ManualForm } from '../ManualSaveDialog.type';

/** The place the form describes, or null while no screen is picked. */
const placeOf = ({ screenId, mode, x, y, facing }: ManualForm): ManualSavePlace | null => {
  if (screenId === null) return null;
  const turned = facing === 'keep' ? {} : { facing };
  return mode === 'arrival' ? { screen: screenId, ...turned } : { screen: screenId, x, y, unit: mode, ...turned };
};

export { placeOf };
