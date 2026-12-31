/* @layer packages @kind logic */
import type { ModManifest, ModNeed } from '../manifest/mod-manifest.type';
import { olderThan } from './older-than';

const missingNeeds = ({ needs }: Pick<ModManifest, 'needs'>, have: readonly Pick<ModManifest, 'id' | 'version'>[]): ModNeed[] =>
  needs.filter(({ id, version }) => {
    const found = have.find((one) => one.id === id);
    return found === undefined || olderThan(found.version, version);
  });

export { missingNeeds };
