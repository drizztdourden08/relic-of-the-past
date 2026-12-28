/* @layer renderer-lib @kind logic */
import { isZip } from '@rotp/roms';
import { ZIP_MARK_BYTES } from './is-zip-file.constants';

const isZipFile = async (file: Blob): Promise<boolean> =>
  isZip(new Uint8Array(await file.slice(0, ZIP_MARK_BYTES).arrayBuffer()));

export { isZipFile };
