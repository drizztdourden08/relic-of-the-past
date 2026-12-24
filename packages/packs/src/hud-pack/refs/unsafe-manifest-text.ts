/* @layer shared-storage @kind logic */
import type { HudPackManifest } from '@rotp/hub-contracts';
import { isUnsafeLabel } from './is-unsafe-label';
import { isUnsafeProse } from './is-unsafe-prose';

const unsafeManifestText = (manifest: HudPackManifest): string | null => {
  const { name, author, version, license, description, basedOn, glyphSets } = manifest;
  const credit = basedOn ? [basedOn.name, basedOn.author, basedOn.semver] : [];
  const labels = [name, author, version, ...credit, ...glyphSets.map((set) => set.name)];
  return labels.find(isUnsafeLabel) ?? [license, description, basedOn?.license ?? ''].find(isUnsafeProse) ?? null;
};

export { unsafeManifestText };
