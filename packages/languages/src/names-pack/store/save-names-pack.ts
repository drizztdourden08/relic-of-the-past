/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { isNamePresetId } from '../../data/name-presets';
import { MAX_NAMES_JSON_BYTES } from '../names-pack.constants';
import type { NamePack } from '../names-pack.type';
import { validateNamesPack } from '../validate-names-pack';
import { JSON_INDENT } from '../write-names-pack.constants';
import { namesPackDir } from './names-pack-dir';
import { namesPackFile } from './names-pack-file';
import { namesPackLicense } from './names-pack-license';
import { MAX_LICENSE_BYTES } from './names-store.constants';

const saveNamesPack = async (files: FileStore, pack: NamePack, license = ''): Promise<void> => {
  if (isNamePresetId(pack.id)) throw new Error(`"${pack.id}" is a built-in names pack and cannot be replaced.`);
  const first = validateNamesPack(pack)[0];
  if (first) throw new Error(`This names pack cannot be saved. ${first.path}: ${first.message}`);

  const encoder = new TextEncoder();
  const bytes = encoder.encode(JSON.stringify(pack, null, JSON_INDENT));
  if (bytes.length > MAX_NAMES_JSON_BYTES) throw new Error('This names pack is too large to save.');

  await files.mkdir(namesPackDir(pack.id));
  await files.writeBytes(namesPackFile(pack.id), bytes);
  const licenseBytes = encoder.encode(license);
  if (license !== '' && licenseBytes.length <= MAX_LICENSE_BYTES) await files.writeBytes(namesPackLicense(pack.id), licenseBytes);
};

export { saveNamesPack };
