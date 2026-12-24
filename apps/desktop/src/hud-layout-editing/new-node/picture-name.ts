/* @layer renderer-components @kind logic */
import type { HudDataPicture } from '@rotp/hud';

const pictureName = (file: string | HudDataPicture): string => (typeof file === 'string' ? file : file.name);

export { pictureName };
