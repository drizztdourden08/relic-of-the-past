/* @layer renderer-lib @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { romsUsingSet } from '@app/profiles/storage/roms-using-set';
import { rebuildRoms } from '../assets-store';
import { platformFiles } from '../platform-files';

const settleLanguageSet = async (id: string): Promise<Text | null> =>
  rebuildRoms(await romsUsingSet(platformFiles(), id));

export { settleLanguageSet };
