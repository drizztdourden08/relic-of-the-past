/* @layer renderer-app @kind constants */
import type { FileSelectLook } from '@rotp/features';

const FILE_SELECT_LOOKS: readonly FileSelectLook[] = ['match', 'enhanced', 'majora', 'modern', 'relic', 'original', 'original-ja'];

const ORIGINAL_PICTURES = { us: 'hud-art/files/look-original.svg', ja: 'hud-art/files/look-original-ja.svg' } as const;

const ORIGINAL_SIZE = { width: 159, height: 89 } as const;

export { FILE_SELECT_LOOKS, ORIGINAL_PICTURES, ORIGINAL_SIZE };
