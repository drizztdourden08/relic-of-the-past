/* @layer renderer-lib @kind logic */
import { listSupplements } from '@app/storage/roms-store';
import { seedHoldsPalace } from './seed-holds-palace';

const palaceFilesMissing = async (randomizer: Profile['randomizer']): Promise<boolean> =>
  seedHoldsPalace(randomizer) && (await listSupplements()).length === 0;

export { palaceFilesMissing };
