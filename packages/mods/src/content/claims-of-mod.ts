/* @layer packages @kind logic */
import { colourClaims } from '../colours/colour-claims';
import type { FoundMod } from '../read/read-mod.type';

const claimsOfMod = ({ manifest, rooms }: Pick<FoundMod, 'manifest' | 'rooms'>): string[] => [
  ...colourClaims(manifest),
  ...Object.values(rooms).flatMap(({ changes }) => (changes === undefined ? [] : [`room:changed-${changes}`])),
];

export { claimsOfMod };
