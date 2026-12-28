/* @layer renderer-components @kind constants */
import { HUD_ART } from '@rotp/hud';

const ART_CATEGORY = 'art';

const ART_TILES: readonly { file: string; label: string; category: string }[] = Object.keys(HUD_ART).map((file) => ({
  file, label: file.split('/').slice(1).join(' '), category: ART_CATEGORY,
}));

export { ART_CATEGORY, ART_TILES };
