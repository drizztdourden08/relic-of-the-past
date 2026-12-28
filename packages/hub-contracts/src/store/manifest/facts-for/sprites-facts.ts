/* @layer shared-store @kind logic */
import { isSpritePackManifest } from '../../../sprite-pack/is-sprite-pack-manifest';
import type { KindFacts } from '../../types';
import type { FirstEntry } from '../read-first-entry';

const spritesFacts = ({ manifest }: FirstEntry): KindFacts | null => (isSpritePackManifest(manifest)
  ? { kind: 'sprites', title: manifest.name, author: manifest.author, targets: manifest.replacements.map(({ target }) => target) }
  : null);

export { spritesFacts };
