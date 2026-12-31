/* @layer shared-store @kind logic */
import { holdsEmail } from '../../hub/names/holds-email';
import { KIND_CONTAINER } from '../containers';
import type { InstalledOrigin, InstalledPack, InstalledRecordView } from './installed-types.type';
import { isInstalledOrigin } from './is-installed-origin';
import { isStoreKind } from './is-store-kind';

const shownOrigin = (origin: InstalledOrigin): InstalledOrigin =>
  (holdsEmail(origin.author.displayName) ? { ...origin, author: { ...origin.author, displayName: '' } } : origin);

const packOfRecord = (record: InstalledRecordView): InstalledPack | null => {
  const { itemId, version, label, container, kind, installedName, installedAt, meta } = record;
  const origin = { name: label, author: meta.author, license: meta.license };
  if (!isStoreKind(kind) || KIND_CONTAINER[kind] !== container) return null;
  if (typeof meta.semver !== 'string' || !isInstalledOrigin(origin)) return null;
  return {
    itemId, kind, version, semver: meta.semver, container: KIND_CONTAINER[kind], installedName, installedAt, origin: shownOrigin(origin),
  };
};

export { packOfRecord };
