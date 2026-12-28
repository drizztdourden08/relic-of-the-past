/* @layer renderer-widgets @kind logic */
import type { InputProfile } from '@rotp/input-mapping';
import type { MappingSource } from '@app/input/snes-button-glyph.type';

const schemeIconSource = (profile: InputProfile | null): MappingSource => {
  const assigned = profile?.assignedDevice;
  if (assigned?.vendorId && assigned.productId) return { icon: null, sourceVid: assigned.vendorId, sourcePid: assigned.productId };
  const mapping = profile?.mappings.find(({ sourceVid, sourcePid }) => sourceVid && sourcePid);
  return { icon: null, sourceVid: mapping?.sourceVid, sourcePid: mapping?.sourcePid };
};

export { schemeIconSource };
