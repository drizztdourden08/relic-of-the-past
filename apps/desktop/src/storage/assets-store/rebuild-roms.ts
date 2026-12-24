/* @layer renderer-lib @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { assets } from '@rotp/roms';
import { log } from '@app/log-bus';
import { failureLine } from '../localized-error';
import { platformFiles } from '../platform-files';
import { listRomsWithStatus } from '../roms-store';
import { settleAssets } from './settle-assets';

const rebuildOne = async (romFile: string): Promise<Text | null> => {
  if ((await assets.rebuildMarks(platformFiles(), romFile)).length === 0) return null;
  const result = await settleAssets(romFile);
  if (result.success) return null;
  const reason = result.error ?? '';
  log.error(`The new text could not be built for ${romFile}: ${failureLine(reason)}`);
  return reason;
};

const rebuildRoms = async (romFiles?: readonly string[]): Promise<Text | null> => {
  let failure: Text | null = null;
  for (const { romFile, hasAssets } of await listRomsWithStatus()) {
    if (!hasAssets || !(romFiles?.includes(romFile) ?? true)) continue;
    failure = (await rebuildOne(romFile)) ?? failure;
  }
  return failure;
};

export { rebuildRoms };
