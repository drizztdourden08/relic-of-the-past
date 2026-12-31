/* @layer renderer-lib @kind logic */
import { gbaNeedsCartridge, gbaOfSeed } from '@rotp/randomizer';
import { listSupplements } from '@app/storage/roms-store';

const gbaFilesMissing = async (randomizer: Pick<NonNullable<Profile['randomizer']>, 'options'>): Promise<boolean> =>
  gbaNeedsCartridge(gbaOfSeed('', randomizer.options.values)) && (await listSupplements()).length === 0;

export { gbaFilesMissing };
