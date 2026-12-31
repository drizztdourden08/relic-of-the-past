/* @layer shared-game @kind logic */
import { CURRENT_STATE_FORMAT } from '../current-format.constants';
import { HDR_BYTES, HDR_LOG_OFFSET, HDR_SNAPSHOT_OFFSET, INDOORS_RAM, RAM_BYTES, ROOM_RAM } from './state-file.constants';

const ramInSnapshot = (): number => {
  const regions: readonly number[] = CURRENT_STATE_FORMAT.regions;
  return regions.slice(0, regions.indexOf(RAM_BYTES)).reduce((sum, bytes) => sum + bytes, 0);
};

const stateRoom = (buffer: ArrayBuffer): number | null => {
  if (buffer.byteLength < HDR_BYTES) return null;
  const view = new DataView(buffer);
  const played = view.getUint32(HDR_LOG_OFFSET, true) + view.getUint32(HDR_SNAPSHOT_OFFSET, true);
  const ram = HDR_BYTES + played + ramInSnapshot();
  if (ram + RAM_BYTES > buffer.byteLength || view.getUint8(ram + INDOORS_RAM) === 0) return null;
  return view.getUint16(ram + ROOM_RAM, true);
};

export { stateRoom };
