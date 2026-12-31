/* @layer renderer-lib @kind logic */
import { alttpMsuConfig, msu } from '@rotp/msu';
import { isModPack } from '@rotp/mods';
import { platformFiles } from '../platform-files';

const listMsuPacks = async () => (await msu.listPacks(alttpMsuConfig, platformFiles())).filter(({ name }) => !isModPack(name));

export { listMsuPacks };
