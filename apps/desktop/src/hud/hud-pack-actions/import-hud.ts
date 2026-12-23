/* @layer renderer-lib @kind logic */
import { importHudPack } from '@rotp/packs';
import { platformFiles } from '@app/storage/platform-files';
import { withProblemText } from './with-problem-text';

const importHud = (bytes: Uint8Array): Promise<{ id: string; name: string }> =>
  withProblemText(() => importHudPack(platformFiles(), bytes));

export { importHud };
