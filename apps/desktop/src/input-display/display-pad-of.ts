/* @layer renderer-lib @kind logic */
import { padFamilyOf } from '@drizztdourden08/brock-input';
import type { DeviceEntry } from '@drizztdourden08/brock-input';
import { padDisplayName, resolveDeviceFromEntry } from '@drizztdourden08/brock-input/renderer';
import { padLookOf } from '@app/input/pad-art';
import type { DisplayPad } from './input-display.type';

const displayPadOf = (entry: DeviceEntry): DisplayPad => {
  const { controls } = resolveDeviceFromEntry(entry);
  return {
    key: entry.deviceKey,
    name: padDisplayName(entry),
    look: padLookOf(entry.sdlType, new Set(controls.map(({ position }) => position))),
    family: entry.family ?? padFamilyOf(entry.sdlType ?? 'unknown'),
    hasButton: entry.hasButton ?? [],
    controls: controls.map(({ position, label, icon }) => ({ position, label, icon })),
  };
};

export { displayPadOf };
