/* @layer bridge-wasm @kind logic */
import { sha1Hex } from '@drizztdourden08/brock-port-kit';
import { stripSmcHeader } from '@rotp/asset-extraction/rom-release';
import { assets } from '@rotp/roms';
import { platformFiles } from '../../storage/platform-files';
import { UNKNOWN_ROM } from './run.constants';

const romSha1Of = async (romFile: string | undefined): Promise<string> => {
  if (romFile === undefined) return UNKNOWN_ROM;
  const bytes = await assets.readRomBytes(platformFiles(), romFile);
  return bytes === null ? UNKNOWN_ROM : (await sha1Hex(stripSmcHeader(bytes))).toLowerCase();
};

export { romSha1Of };
