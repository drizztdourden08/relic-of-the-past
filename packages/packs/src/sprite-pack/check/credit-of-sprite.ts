/* @layer shared-storage @kind logic */
import type { SpriteCredit, SpritePackManifest, SpriteReplacement } from '@rotp/hub-contracts';

const creditOfSprite = ({ name, author, license }: SpritePackManifest, { credit }: SpriteReplacement): SpriteCredit =>
  credit ?? { name: author, pack: name, license };

export { creditOfSprite };
