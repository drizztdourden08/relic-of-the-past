/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import type { DisplayMapping } from '@app/input-display';
import { inputDisplaySource } from '@app/input-display/input-display-source';

const withoutOwnNames = (mapping: DisplayMapping): DisplayMapping => ({
  ...mapping,
  profile: mapping.profile && { ...mapping.profile, id: '', name: '' },
  devices: mapping.devices.map((device) => ({ ...device, rawId: '' })),
});

const readStreamMapping = (): StreamSlices['mapping'] => {
  const { pads, mapping } = inputDisplaySource.getState();
  return { setup: { pads, mapping: mapping && withoutOwnNames(mapping) } };
};

export { readStreamMapping };
