/* @layer packages @kind logic */
import type { ModManifest } from '../manifest/mod-manifest.type';
import { accessKeysOf } from './access-keys-of';
import type { ModAbout } from './mod-library.type';

const asksMore = (manifest: Pick<ModManifest, 'level' | 'access'>, about: Pick<ModAbout, 'granted'> | undefined): boolean =>
  accessKeysOf(manifest).some((key) => about?.granted.includes(key) !== true);

export { asksMore };
