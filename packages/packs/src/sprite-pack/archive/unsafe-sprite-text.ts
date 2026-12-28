/* @layer shared-storage @kind logic */
import type { SpritePackManifest } from '@rotp/hub-contracts';
import { isUnsafeLabel } from '../../hud-pack/refs/is-unsafe-label';
import { isUnsafeProse } from '../../hud-pack/refs/is-unsafe-prose';

const unsafeSpriteText = (manifest: SpritePackManifest): string | null => {
  const { name, author, version, license, description, basedOn, replacements } = manifest;
  const credits = replacements.flatMap(({ credit }) => (credit ? [credit] : []));
  const source = basedOn ? [basedOn.name, basedOn.author, basedOn.semver] : [];
  const labels = [name, author, version, ...source, ...credits.flatMap((credit) => [credit.name, credit.pack])];
  const prose = [license, description, basedOn?.license ?? '', ...credits.map((credit) => credit.license)];
  return labels.find(isUnsafeLabel) ?? prose.find(isUnsafeProse) ?? null;
};

export { unsafeSpriteText };
