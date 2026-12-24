/* @layer shared-store @kind logic */
import type { BasedOn } from '@rotp/game-data';
import type { InstalledPack } from './installed-types.type';

const basedOnOfPack = (pack: InstalledPack): BasedOn => {
  const { itemId, semver, origin } = pack;
  return { itemId, name: origin.name, author: origin.author.displayName, license: origin.license, semver };
};

export { basedOnOfPack };
