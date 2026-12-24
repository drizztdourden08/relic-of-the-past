/* @layer renderer-lib @kind logic */
import type { DetectedDevice } from '@rotp/input-mapping';
import { padHex, resolveIconByVidPid } from '@rotp/input-mapping';
import type { MappingSource, ProfileMapping } from './snes-button-glyph.type';

const liveSdlType = (vid: string, pid: string, devices: DetectedDevice[]): string | null =>
  devices.find((d) => d.type === 'gamepad' && d.connected && d.vendorId && d.productId
    && padHex(d.vendorId) === vid && padHex(d.productId) === pid)?.sdlType ?? null;

const mappingIcon = (source: MappingSource, binding: ProfileMapping['binding'], devices: DetectedDevice[]): ProfileMapping['icon'] => {
  const vid = source.sourceVid ? padHex(source.sourceVid) : null;
  const pid = source.sourcePid ? padHex(source.sourcePid) : null;
  return vid && pid ? resolveIconByVidPid(vid, pid, binding, liveSdlType(vid, pid, devices)) : source.icon;
};

export { mappingIcon };
