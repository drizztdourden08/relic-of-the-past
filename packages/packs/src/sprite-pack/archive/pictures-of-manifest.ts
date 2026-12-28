/* @layer shared-storage @kind logic */
import type { SpritePackManifest } from '@rotp/hub-contracts';
import { SpritePackError } from '../problem/sprite-pack-error';
import type { ManifestPictures } from './sprite-archive.type';

const picturesOfManifest = ({ replacements, previews }: SpritePackManifest): ManifestPictures => {
  const sheets = new Set(replacements.flatMap(({ sheet }) => (sheet === undefined ? [] : [sheet])));
  const repeated = previews.find((name, at) => previews.indexOf(name) !== at);
  if (repeated !== undefined) throw new SpritePackError('bad-manifest', repeated);
  return { sheets: [...sheets].sort(), previews: [...previews].sort() };
};

export { picturesOfManifest };
