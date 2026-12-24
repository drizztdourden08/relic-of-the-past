/* @layer renderer-lib @kind logic */
import { importHudPack } from '@rotp/packs';
import { platformFiles } from '@app/storage/platform-files';

const importHud = (bytes: Uint8Array): Promise<{ id: string; name: string }> => importHudPack(platformFiles(), bytes);

export { importHud };
