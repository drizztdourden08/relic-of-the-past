/* @layer shared-store @kind logic */
import { isHudPackManifest } from '../../../hud-pack/is-hud-pack-manifest';
import type { KindFacts } from '../../types';
import type { FirstEntry } from '../read-first-entry';

const hudFacts = ({ manifest }: FirstEntry): KindFacts | null => (isHudPackManifest(manifest)
  ? { kind: 'hud', title: manifest.name, author: manifest.author, parts: [...manifest.parts] }
  : null);

export { hudFacts };
