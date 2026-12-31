/* @layer renderer-lib @kind logic */
import { library } from '@rotp/packs';
import { showsPack } from '@app/mods/content/shows-pack';
import { platformFiles } from '../platform-files';

const listLinkSprites = async (): Promise<string[]> => (await library.listLinkSprites(platformFiles())).filter(showsPack);

export { listLinkSprites };
