/* @layer renderer-components @kind logic */
import { readHudPack } from '@rotp/packs';
import type { HudPackManifest } from '@rotp/hub-contracts';
import type { PackSource } from '../../../packs/pack-source.type';

const readHudManifest = async (source: PackSource): Promise<HudPackManifest> => {
  const { manifest } = await readHudPack(await source.range(0, source.bytes));
  return manifest;
};

export { readHudManifest };
