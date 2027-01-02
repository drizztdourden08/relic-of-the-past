/* @layer renderer-lib @kind logic */
import { assets } from '@rotp/roms';
import { platformFiles } from '../platform-files';

const isCartridgeLost = async (romFile: string): Promise<boolean> => (await assets.lostSupplements(platformFiles(), romFile)).length > 0;

export { isCartridgeLost };
