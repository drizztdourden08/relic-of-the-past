/* @layer renderer-lib @kind logic */
import type { DeviceEntry } from '@drizztdourden08/brock-input';
import type { InputProfile } from '@rotp/input-mapping';
import { HEX } from './controller-kind.constants';

const activeEntry = (entries: readonly DeviceEntry[], profile: InputProfile | null): DeviceEntry | undefined => {
  const assigned = profile?.assignedDevice;
  if (!assigned) return undefined;
  const vendorId = Number.parseInt(assigned.vendorId, HEX);
  const productId = Number.parseInt(assigned.productId, HEX);
  return entries.find((entry) => entry.vendorId === vendorId && entry.productId === productId);
};

export { activeEntry };
