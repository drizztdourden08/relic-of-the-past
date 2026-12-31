/* @layer renderer-lib @kind logic */
import { library } from '@rotp/packs';
import { showsPack } from '@app/mods/content/shows-pack';
import { platformFiles } from '../platform-files';

const readLinkSprite = (name: string): Promise<Uint8Array | null> =>
  (showsPack(name) ? library.readLinkSprite(platformFiles(), name) : Promise.resolve(null));

export { readLinkSprite };
